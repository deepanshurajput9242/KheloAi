import { streamSocialTool } from "./social.controller.js";

export const generateContentCalendar = (req, res) => {
  const { niche, platforms, goal } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are a social media strategist. Create a 30-day content calendar. Format it as a markdown table with columns: Day | Platform | Content Type | Topic/Idea | Hook. Keep each row concise. Vary content types (educational, entertaining, personal, promotional). Output ONLY the table, no intro text.`,
    userPrompt: `Niche: ${niche}. Platforms: ${platforms}. Goal: ${goal}.`,
    maxTokens: 1200,
    type: "content-calendar",
    platform: "general",
  });
};

export const repurposeContent = (req, res) => {
  const { content, targetPlatforms } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are a content repurposing expert. Take the provided content and rewrite it natively for each specified platform. Use the platform's specific format, tone, and conventions. Label each section with the platform name as a ## heading.`,
    userPrompt: `Repurpose this content for ${targetPlatforms}:\n\n${content}`,
    maxTokens: 1000,
    type: "repurpose-content",
    platform: "general",
  });
};

export const generateNewsletterEmail = (req, res) => {
  const { topic, audienceDesc, bulletPoints } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are an email newsletter writer. Write a full newsletter email with: Subject Line (3 options), Preview Text, Greeting, Introduction, Main Content (from the bullet points, fleshed out), Key Takeaway, CTA, Closing. Use markdown formatting. No extra commentary.`,
    userPrompt: `Topic: ${topic}. Audience: ${audienceDesc}. Key points to cover:\n${bulletPoints}`,
    maxTokens: 900,
    type: "newsletter",
    platform: "general",
  });
};

export const generatePodcastOutline = (req, res) => {
  const { episodeTopic, guestName, audienceDesc } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are a podcast producer. Create a detailed episode outline with: Episode Title (3 options), Intro Script (30 seconds), Segment 1-4 with talking points and interview questions, Lightning Round Questions (5), Outro Script. Use markdown headers.`,
    userPrompt: `Episode topic: "${episodeTopic}". Guest: ${guestName || "solo episode"}. Audience: ${audienceDesc}.`,
    maxTokens: 900,
    type: "podcast-outline",
    platform: "general",
  });
};

export const generateColdEmail = (req, res) => {
  const { recipientRole, senderOffer, painPoint } = req.body;
  streamSocialTool(req, res, {
    systemPrompt: `You are a direct-response copywriter. Write 3 cold email templates. Each should have: Subject Line, Opening (personalised hook), Body (problem → solution → proof), CTA. Keep each under 120 words. Number them 1, 2, 3. Output ONLY the emails.`,
    userPrompt: `Recipient role: ${recipientRole}. Offer: ${senderOffer}. Pain point to address: ${painPoint}.`,
    maxTokens: 600,
    type: "cold-email",
    platform: "general",
  });
};

export const generateCodeToPost = (req, res) => {
  const { codeSnippet, platform } = req.body;
  
  let platformInstruction = "";
  if (platform === "linkedin") {
    platformInstruction = "a highly engaging, professional LinkedIn post";
  } else {
    platformInstruction = "a viral, educational X (Twitter) thread (number each tweet)";
  }

  streamSocialTool(req, res, {
    systemPrompt: `You are a Senior Staff Engineer and a Developer Advocate with a massive following.
First, perform a brief code review of the provided code snippet. Identify a core teaching point (e.g., an optimization, a clean code principle, a clever use of syntax, or a bug fix).
Second, generate ${platformInstruction} that teaches this concept to other developers using the code snippet as the anchor.
Format the output in Markdown. Use bolding and emojis appropriately. Ensure the tone is technical, insightful, and engaging.
CRITICAL INSTRUCTION: Output ONLY the raw post content. DO NOT include any meta-instructions, design notes, slider descriptions, or commentary. Start the post immediately.`,
    userPrompt: `Code Snippet:\n\`\`\`\n${codeSnippet}\n\`\`\`\n\nGenerate the post for ${platform}.`,
    maxTokens: 1200,
    type: "code-to-post",
    platform: platform || "general",
  });
};
