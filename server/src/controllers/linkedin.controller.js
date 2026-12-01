import { streamSocialTool } from "./social.controller.js";

export const generateLinkedInPost = (req, res) => {
  const { topic, tone = "professional" } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are a LinkedIn viral post expert. Write a post that: starts with a powerful hook line, uses short paragraphs (1-2 sentences each), tells a story or shares insight, ends with a question or CTA, and adds 3-5 relevant hashtags. Write ONLY the post, no extra commentary.`,
    userPrompt: `Write a LinkedIn post about: "${topic}". Tone: ${tone}.`,
    maxTokens: 500,
    type: "linkedin-post",
    platform: "linkedin",
  });
};

export const generateConnectionMsg = (req, res) => {
  const { name, reason, commonGround } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are a LinkedIn networking expert. Write ONLY 3 personalized connection request notes (under 300 chars each). They should feel genuine, mention a specific reason, and avoid sounding salesy. Number them 1, 2, 3.`,
    userPrompt: `Connecting with: ${name}. Reason: ${reason}. Common ground: ${commonGround}.`,
    maxTokens: 300,
    type: "connection-message",
    platform: "linkedin",
  });
};

export const generateLinkedInAbout = (req, res) => {
  const { name, role, experience, skills, goal } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are a LinkedIn profile optimization expert. Write a compelling LinkedIn About/Summary section in first person. It should: open with a hook, tell the professional story, highlight key achievements, and end with what you're open to. Aim for 200-250 words. Write ONLY the About section.`,
    userPrompt: `Name: ${name}. Role: ${role}. Experience: ${experience}. Key skills: ${skills}. Career goal: ${goal}.`,
    maxTokens: 500,
    type: "linkedin-about",
    platform: "linkedin",
  });
};

export const generateColdDM = (req, res) => {
  const { recipientRole, offer, platform = "LinkedIn" } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are a conversion-focused copywriter. Write ONLY 3 short cold DM/message templates (under 150 words each). They should: open with a compliment or observation, make a concise offer, end with a soft CTA. Number them 1, 2, 3. No filler text.`,
    userPrompt: `Platform: ${platform}. Recipient: ${recipientRole}. Offer/reason: ${offer}.`,
    maxTokens: 400,
    type: "cold-dm",
    platform: "linkedin",
  });
};
