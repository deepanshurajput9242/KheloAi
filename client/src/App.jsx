import React, { Suspense, lazy } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import CentralLoader from "./components/ui/CentralLoader";

// Layout
import Layout from "./components/layout/Layout";
import PremiumWrapper from "./components/ui/PremiumWrapper";

// Dynamically import all pages for Code Splitting and Route Transitions
const HomePage = lazy(() => import("./pages/HomePage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const CommunityPage = lazy(() => import("./pages/CommunityPage"));

// Pages — Original AI Tools
const WriteArticlePage = lazy(() => import("./pages/ai/WriteArticlePage"));
const BlogTitlesPage = lazy(() => import("./pages/ai/BlogTitlesPage"));
const GenerateImagesPage = lazy(() => import("./pages/ai/GenerateImagesPage"));
const RemoveBackgroundPage = lazy(() => import("./pages/ai/RemoveBackgroundPage"));
const RemoveObjectPage = lazy(() => import("./pages/ai/RemoveObjectPage"));
const ReviewResumePage = lazy(() => import("./pages/ai/ReviewResumePage"));

// Pages — Instagram
const CaptionPage = lazy(() => import("./pages/instagram/CaptionPage"));
const HashtagsPage = lazy(() => import("./pages/instagram/HashtagsPage"));
const ReelScriptPage = lazy(() => import("./pages/instagram/ReelScriptPage"));

// Pages — LinkedIn
const PostPage = lazy(() => import("./pages/linkedin/PostPage"));
const ConnectionMsgPage = lazy(() => import("./pages/linkedin/ConnectionMsgPage"));

// Pages — YouTube
const ScriptPage = lazy(() => import("./pages/youtube/ScriptPage"));
const IdeasPage = lazy(() => import("./pages/youtube/IdeasPage"));

// Pages — X
const ThreadPage = lazy(() => import("./pages/x/ThreadPage"));

// Pages — Creator Tools
const ThumbnailPage = lazy(() => import("./pages/creator/ThumbnailPage"));
const ContentCalendarPage = lazy(() => import("./pages/creator/ContentCalendarPage"));
const RepurposePage = lazy(() => import("./pages/creator/RepurposePage"));
const CodeToPostPage = lazy(() => import("./pages/creator/CodeToPostPage"));

/**
 * RouteTransitionHandler
 * Forces a tiny delay when shifting routes to show the central loader smoothly
 * even when the chunk is already cached, fulfilling the "on shifting any route" requirement.
 */
const RouteTransitionHandler = ({ children }) => {
  const location = useLocation();
  const [isPending, setIsPending] = React.useState(false);

  React.useEffect(() => {
    // When location changes, briefly show the loader
    setIsPending(true);
    const timer = setTimeout(() => {
      setIsPending(false);
    }, 750); // 750ms smooth GitHub-style transition
    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (isPending) {
    return <CentralLoader />;
  }

  return children;
};

const App = () => {
  return (
    <div>
      <Toaster position="top-right" />
      <Suspense fallback={<CentralLoader />}>
        <RouteTransitionHandler>
          <Routes>
            <Route path="/" element={<HomePage />} />

            <Route path="/ai" element={<Layout />}>
              <Route index element={<DashboardPage />} />

              {/* Original AI Tools */}
              <Route path="write-article"     element={<WriteArticlePage />} />
              <Route path="blog-titles"       element={<BlogTitlesPage />} />
              <Route path="generate-images"   element={<PremiumWrapper title="AI Image Gen" description="Generate stunning AI images."><GenerateImagesPage /></PremiumWrapper>} />
              <Route path="remove-background" element={<PremiumWrapper title="Background Removal" description="Remove image backgrounds instantly."><RemoveBackgroundPage /></PremiumWrapper>} />
              <Route path="remove-object"     element={<PremiumWrapper title="Object Removal" description="Remove unwanted objects seamlessly."><RemoveObjectPage /></PremiumWrapper>} />
              <Route path="review-resume"     element={<PremiumWrapper title="AI Resume Review" description="Get expert AI-powered resume feedback."><ReviewResumePage /></PremiumWrapper>} />
              <Route path="community"         element={<CommunityPage />} />

              {/* Instagram */}
              <Route path="instagram/caption"  element={<CaptionPage />} />
              <Route path="instagram/hashtags" element={<HashtagsPage />} />
              <Route path="instagram/reel"     element={<PremiumWrapper title="Reel Scripts" description="Generate engaging short-form video scripts."><ReelScriptPage /></PremiumWrapper>} />

              {/* LinkedIn */}
              <Route path="linkedin/post"       element={<PostPage />} />
              <Route path="linkedin/connection" element={<ConnectionMsgPage />} />

              {/* YouTube */}
              <Route path="youtube/script" element={<PremiumWrapper title="YouTube Scripts" description="Write high-retention full-length video scripts."><ScriptPage /></PremiumWrapper>} />
              <Route path="youtube/ideas"  element={<IdeasPage />} />

              {/* X */}
              <Route path="x/thread" element={<ThreadPage />} />

              {/* Creator Tools */}
              <Route path="creator/thumbnail" element={<PremiumWrapper title="Thumbnails & Posters" description="Generate 16:9 and 1.91:1 high-quality thumbnails."><ThumbnailPage /></PremiumWrapper>} />
              <Route path="creator/calendar"  element={<PremiumWrapper title="Content Calendar" description="Plan an entire month of optimized social content."><ContentCalendarPage /></PremiumWrapper>} />
              <Route path="creator/repurpose" element={<PremiumWrapper title="Content Repurposer" description="Transform your GitHub READMEs into viral content."><RepurposePage /></PremiumWrapper>} />
              <Route path="creator/code-to-post" element={<PremiumWrapper title="Code-to-Viral-Post" description="Transform raw code snippets into viral tech threads."><CodeToPostPage /></PremiumWrapper>} />
            </Route>
          </Routes>
        </RouteTransitionHandler>
      </Suspense>
    </div>
  );
};

export default App;
