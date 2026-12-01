import { streamSocialTool } from "./social.controller.js";

export const generateCaption = (req, res) => {
  const { topic, tone = "engaging", platform = "Instagram" } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are a viral Instagram content expert. Write ONLY the caption with emojis, a strong hook, body, CTA and 5 relevant hashtags at the end. No extra commentary.`,
    userPrompt: `Write an Instagram caption about: "${topic}". Tone: ${tone}.`,
    maxTokens: 300,
    type: "instagram-caption",
    platform: "instagram",
  });
};

export const generateHashtags = (req, res) => {
  const { topic, niche } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are an Instagram growth expert. Output ONLY a numbered list of 30 hashtags (mix of high, medium, and low competition). Group them as: High Volume, Medium Volume, Niche. No intro text.`,
    userPrompt: `Generate 30 Instagram hashtags for the topic "${topic}" in the niche: ${niche}.`,
    maxTokens: 400,
    type: "instagram-hashtags",
    platform: "instagram",
  });
};

export const generateReelScript = (req, res) => {
  const { topic, duration = "60" } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are a viral Reels/TikTok/Shorts script writer. Write a punchy ${duration}-second script with: Hook (first 3 seconds), Main Content (value delivery), CTA (last 5 seconds). Use [HOOK], [CONTENT], [CTA] labels. Keep it conversational and energetic.`,
    userPrompt: `Write a ${duration}-second reel script about: "${topic}".`,
    maxTokens: 500,
    type: "reel-script",
    platform: "instagram",
  });
};

export const generateInstaBio = (req, res) => {
  const { name, niche, cta } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are an Instagram profile optimizer. Write ONLY 3 different bio options (150 chars each). Each bio should include emoji, value proposition, and CTA. Number them 1, 2, 3. No extra text.`,
    userPrompt: `Name: ${name}. Niche: ${niche}. CTA goal: ${cta}.`,
    maxTokens: 250,
    type: "instagram-bio",
    platform: "instagram",
  });
};
