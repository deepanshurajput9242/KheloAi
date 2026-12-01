import { streamSocialTool } from "./social.controller.js";

export const generateYouTubeScript = (req, res) => {
  const { topic, duration = "10 minutes", style = "educational" } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are a professional YouTube scriptwriter. Write a full video script with these clearly labeled sections: [HOOK] (first 30 seconds to grab attention), [INTRO] (channel intro + what viewer will learn), [MAIN CONTENT] (broken into 3-5 subsections with headers), [TRANSITIONS] (smooth transitions between points), [OUTRO] (CTA to like, comment, subscribe). Keep it conversational, engaging, and formatted with markdown headers.`,
    userPrompt: `Write a ${duration} ${style} YouTube video script about: "${topic}".`,
    maxTokens: 1500,
    type: "youtube-script",
    platform: "youtube",
  });
};

export const generateYouTubeTitleDesc = (req, res) => {
  const { topic, keywords } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are a YouTube SEO expert. Output in this exact format:\n\n## Titles\n(5 SEO-optimized title options, numbered)\n\n## Description\n(Full 200-word SEO-optimized video description with keywords, timestamps placeholder, and links section)\n\n## Tags\n(20 comma-separated tags)\n\nNo extra commentary.`,
    userPrompt: `Topic: "${topic}". Target keywords: ${keywords}.`,
    maxTokens: 700,
    type: "youtube-title-desc",
    platform: "youtube",
  });
};

export const generateVideoIdeas = (req, res) => {
  const { niche, targetAudience } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are a YouTube content strategist. Generate ONLY a numbered list of 10 video ideas. For each idea include: the title, a one-line hook, and estimated viewer intent (Informational/Entertaining/Inspirational). Format each as:\n\n**[Number]. [Title]**\nHook: ...\nIntent: ...\n\nNo intro text.`,
    userPrompt: `Niche: ${niche}. Target audience: ${targetAudience}.`,
    maxTokens: 600,
    type: "youtube-ideas",
    platform: "youtube",
  });
};

export const generateShortsScript = (req, res) => {
  const { topic, duration = "60" } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are a viral YouTube Shorts/Reels/TikTok scriptwriter. Write a ${duration}-second vertical video script with:\n[HOOK] - First 3 seconds (pattern interrupt)\n[VALUE] - Core content\n[CTA] - Last 3 seconds\n\nKeep sentences short (under 10 words). High energy. No filler.`,
    userPrompt: `Write a ${duration}-second YouTube Shorts script about: "${topic}".`,
    maxTokens: 400,
    type: "shorts-script",
    platform: "youtube",
  });
};
