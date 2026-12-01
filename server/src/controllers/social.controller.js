import OpenAI from "openai";
import { getAuth } from "@clerk/express";
import { clerkClient } from "@clerk/express";
import sql from "../config/db.config.js";

const AI = new OpenAI({
  apiKey: process.env.MISTRAL_API_KEY,
  baseURL: "https://api.mistral.ai/v1",
});

/**
 * Generic SSE streaming handler for all social/creator tools.
 * @param {object} opts
 * @param {string} opts.systemPrompt
 * @param {string} opts.userPrompt
 * @param {number} opts.maxTokens
 * @param {string} opts.type        – saved to creations.type
 * @param {string} opts.platform    – saved to creations.platform
 * @param {boolean} opts.isPremiumOnly
 */
export const streamSocialTool = async (req, res, opts) => {
  const { systemPrompt, userPrompt, maxTokens = 800, type, platform, isPremiumOnly = false } = opts;

  try {
    const { userId } = getAuth(req);
    const plan = req.plan;
    const free_usage = req.free_usage;

    if (isPremiumOnly && plan !== "premium") {
      return res.json({ success: false, message: "This feature is only available for premium subscribers." });
    }

    if (plan !== "premium" && free_usage >= 10) {
      return res.json({ success: false, message: "Limit reached. Upgrade to continue." });
    }

    // SSE headers
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders();

    const stream = await AI.chat.completions.create({
      model: "mistral-small-latest",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user",   content: userPrompt },
      ],
      temperature: 0.75,
      max_tokens: maxTokens,
      stream: true,
    });

    let fullContent = "";
    for await (const chunk of stream) {
      const token = chunk.choices[0]?.delta?.content || "";
      if (token) {
        fullContent += token;
        res.write(`data: ${JSON.stringify({ token })}\n\n`);
      }
    }

    // Save to DB
    await sql`INSERT INTO creations (user_id, prompt, content, type, platform)
              VALUES (${userId}, ${userPrompt}, ${fullContent}, ${type}, ${platform})`;

    // Update free usage
    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: { free_usage: free_usage + 1 },
      });
    }

    res.write(`data: [DONE]\n\n`);
    res.end();
  } catch (error) {
    console.error(`[${type}] error:`, error.message);
    if (!res.headersSent) {
      res.json({ success: false, message: error.message });
    } else {
      res.write(`data: ${JSON.stringify({ error: error.message })}\n\n`);
      res.end();
    }
  }
};
