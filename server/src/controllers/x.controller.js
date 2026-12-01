import { streamSocialTool } from "./social.controller.js";

export const generateThread = (req, res) => {
  const { topic, style = "educational" } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are a viral X (formerly Twitter) thread writer. Write a 10-post thread. Format each post as:\n\n**Post 1/10:**\n[content]\n\n**Post 2/10:**\n[content]\n\n...and so on.\n\nRules: Post 1 = hook (make it unmissable). Each post max 280 chars. Post 10 = summary + follow CTA. Use emojis sparingly.`,
    userPrompt: `Write a viral X thread about: "${topic}". Style: ${style}.`,
    maxTokens: 800,
    type: "x-thread",
    platform: "x",
  });
};

export const rewriteTweet = (req, res) => {
  const { tweet, goal = "viral" } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are an X (formerly Twitter) copywriting expert. Rewrite the given post to make it more ${goal}. Provide 3 rewritten versions, numbered 1-3. Each must be under 280 characters. No commentary, just the 3 options.`,
    userPrompt: `Original post: "${tweet}". Goal: make it more ${goal}.`,
    maxTokens: 300,
    type: "x-rewrite",
    platform: "x",
  });
};

export const generateXBio = (req, res) => {
  const { name, niche, personality } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are an X (formerly Twitter) profile expert. Write 3 bio options (max 160 chars each). Each should: show personality, mention what you post about, and include 1-2 emojis. Number them 1, 2, 3. Output ONLY the bios.`,
    userPrompt: `Name: ${name}. Niche: ${niche}. Personality: ${personality}.`,
    maxTokens: 250,
    type: "x-bio",
    platform: "x",
  });
};
