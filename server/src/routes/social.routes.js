import express from 'express';
import { auth } from '../middlewares/auth.middleware.js';
import { generateCaption, generateHashtags, generateReelScript, generateInstaBio } from '../controllers/instagram.controller.js';
import { generateLinkedInPost, generateConnectionMsg, generateLinkedInAbout, generateColdDM } from '../controllers/linkedin.controller.js';
import { generateYouTubeScript, generateYouTubeTitleDesc, generateVideoIdeas, generateShortsScript } from '../controllers/youtube.controller.js';
import { generateThread, rewriteTweet, generateXBio } from '../controllers/x.controller.js';
import { generateContentCalendar, repurposeContent, generateNewsletterEmail, generatePodcastOutline, generateColdEmail, generateCodeToPost } from '../controllers/creator.controller.js';

const socialRouter = express.Router();

// Instagram
socialRouter.post('/instagram/caption',    auth, generateCaption);
socialRouter.post('/instagram/hashtags',   auth, generateHashtags);
socialRouter.post('/instagram/reel-script',auth, generateReelScript);
socialRouter.post('/instagram/bio',        auth, generateInstaBio);

// LinkedIn
socialRouter.post('/linkedin/post',           auth, generateLinkedInPost);
socialRouter.post('/linkedin/connection-msg', auth, generateConnectionMsg);
socialRouter.post('/linkedin/about',          auth, generateLinkedInAbout);
socialRouter.post('/linkedin/cold-dm',        auth, generateColdDM);

// YouTube
socialRouter.post('/youtube/script',      auth, generateYouTubeScript);
socialRouter.post('/youtube/title-desc',  auth, generateYouTubeTitleDesc);
socialRouter.post('/youtube/ideas',       auth, generateVideoIdeas);
socialRouter.post('/youtube/shorts',      auth, generateShortsScript);

// X (formerly Twitter)
socialRouter.post('/x/thread',   auth, generateThread);
socialRouter.post('/x/rewrite',  auth, rewriteTweet);
socialRouter.post('/x/bio',      auth, generateXBio);

// Creator Tools
socialRouter.post('/creator/content-calendar', auth, generateContentCalendar);
socialRouter.post('/creator/code-to-post',      auth, generateCodeToPost);
socialRouter.post('/creator/repurpose',         auth, repurposeContent);
socialRouter.post('/creator/newsletter',        auth, generateNewsletterEmail);
socialRouter.post('/creator/podcast-outline',   auth, generatePodcastOutline);
socialRouter.post('/creator/cold-email',        auth, generateColdEmail);

export default socialRouter;
