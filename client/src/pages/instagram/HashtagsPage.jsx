import React, { useState } from "react";
import { Hash, Send, Sparkles } from "lucide-react";
import { useStream } from "../../hooks/useStream";
import StreamResult from "../../components/ui/StreamResult";

const InstagramHashtags = () => {
  const [topic, setTopic] = useState("");
  const [niche, setNiche] = useState("");
  const { content, loading, generate, resultRef } = useStream("/api/social/instagram/hashtags");

  const onSubmit = (e) => {
    e.preventDefault();
    generate({ topic, niche });
  };

  return (
    <div className="p-3 sm:p-6 md:p-8 flex flex-col items-center gap-6 w-full max-w-5xl lg:max-w-6xl mx-auto">
      <form onSubmit={onSubmit} className="sheryians-card w-full p-4 sm:p-6 rounded-2xl space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center">
            <Hash className="w-5 h-5 text-pink-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">Hashtag Pack Generator</h1>
            <p className="text-xs text-slate-400">30 targeted hashtags — high, medium & niche</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Post Topic</label>
          <input value={topic} onChange={e => setTopic(e.target.value)} required
            className="sheryians-input w-full p-3 text-sm rounded-xl"
            placeholder="e.g. Morning skincare routine, Gym motivation..." />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Your Niche</label>
          <input value={niche} onChange={e => setNiche(e.target.value)} required
            className="sheryians-input w-full p-3 text-sm rounded-xl"
            placeholder="e.g. Fitness, Fashion, Travel, Tech..." />
        </div>

        <button disabled={loading} className="sheryians-btn-primary w-full flex justify-center items-center gap-2 p-3.5 rounded-xl text-sm font-bold disabled:opacity-60">
          {loading ? <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Send className="w-5 h-5" />}
          Generate Hashtags
        </button>
      </form>

      <div className="sheryians-card w-full p-4 sm:p-6 rounded-2xl flex flex-col" >
        <div className="flex items-center gap-3 border-b border-white/10 pb-4 shrink-0">
          <Sparkles className="w-5 h-5 text-pink-400" />
          <h2 className="text-lg font-bold text-white">Your Hashtag Pack</h2>
        </div>
        <div className="mt-4 flex-1 overflow-hidden">
          <StreamResult content={content} loading={loading} resultRef={resultRef} accentColor="pink" emptyIcon={Hash} emptyText='Enter topic & niche then click "Generate Hashtags"' />
        </div>
      </div>
    </div>
  );
};

export default InstagramHashtags;
