import React, { useState } from "react";
import { Youtube, Send, Sparkles, Lightbulb } from "lucide-react";
import { useStream } from "../../hooks/useStream";
import StreamResult from "../../components/ui/StreamResult";

const YouTubeIdeas = () => {
  const [niche, setNiche] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const { content, loading, generate, resultRef } = useStream("/api/social/youtube/ideas");

  const onSubmit = (e) => {
    e.preventDefault();
    generate({ niche, targetAudience });
  };

  return (
    <div className="p-3 sm:p-6 md:p-8 flex flex-col items-center gap-6 w-full max-w-5xl lg:max-w-6xl mx-auto">
      <form onSubmit={onSubmit} className="sheryians-card w-full p-4 sm:p-6 rounded-2xl space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center">
            <Lightbulb className="w-5 h-5 text-red-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">Video Idea Generator</h1>
            <p className="text-xs text-slate-400">10 video ideas with hooks & intent</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Your Niche / Channel Topic</label>
          <input value={niche} onChange={e => setNiche(e.target.value)} required
            className="sheryians-input w-full p-3 text-sm rounded-xl"
            placeholder="e.g. Personal finance, Web development, Fitness..." />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Target Audience</label>
          <input value={targetAudience} onChange={e => setTargetAudience(e.target.value)} required
            className="sheryians-input w-full p-3 text-sm rounded-xl"
            placeholder="e.g. College students, beginner developers, working moms..." />
        </div>

        <button disabled={loading} className="sheryians-btn-primary w-full flex justify-center items-center gap-2 p-3.5 rounded-xl text-sm font-bold disabled:opacity-60">
          {loading ? <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Send className="w-5 h-5" />}
          Generate Ideas
        </button>
      </form>

      <div className="sheryians-card w-full p-4 sm:p-6 rounded-2xl flex flex-col" >
        <div className="flex items-center gap-3 border-b border-white/10 pb-4 shrink-0">
          <Sparkles className="w-5 h-5 text-red-400" />
          <h2 className="text-lg font-bold text-white">Video Ideas</h2>
        </div>
        <div className="mt-4 flex-1 overflow-hidden">
          <StreamResult content={content} loading={loading} resultRef={resultRef} accentColor="red" emptyIcon={Lightbulb} emptyText="Enter niche & audience to get 10 targeted video ideas" />
        </div>
      </div>
    </div>
  );
};

export default YouTubeIdeas;
