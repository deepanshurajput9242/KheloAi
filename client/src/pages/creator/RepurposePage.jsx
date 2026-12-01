import React, { useState } from "react";
import { RefreshCw, Send, Sparkles } from "lucide-react";
import { useStream } from "../../hooks/useStream";
import StreamResult from "../../components/ui/StreamResult";

const platformOptions = ["Instagram", "LinkedIn", "YouTube", "X (Twitter)", "Newsletter"];

const RepurposeContent = () => {
  const [content, setInputContent] = useState("");
  const [targetPlatforms, setTargetPlatforms] = useState(["Instagram", "LinkedIn"]);
  const { content: output, loading, generate, resultRef } = useStream("/api/social/creator/repurpose");

  const togglePlatform = (p) => {
    setTargetPlatforms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    generate({ content, targetPlatforms: targetPlatforms.join(", ") });
  };

  return (
    <div className="p-3 sm:p-6 md:p-8 flex flex-col items-center gap-6 w-full max-w-5xl lg:max-w-6xl mx-auto">
      <form onSubmit={onSubmit} className="sheryians-card w-full p-4 sm:p-6 rounded-2xl space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
            <RefreshCw className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">Content Repurposer</h1>
            <p className="text-xs text-slate-400">Turn 1 piece of content into 5 platform posts</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Your Original Content</label>
          <textarea value={content} onChange={e => setInputContent(e.target.value)} required rows={6}
            className="sheryians-input w-full p-3 text-sm rounded-xl resize-none"
            placeholder="Paste your blog post, article, video transcript or any piece of content here..." />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Target Platforms</label>
          <div className="flex flex-wrap gap-2">
            {platformOptions.map(p => (
              <button type="button" key={p} onClick={() => togglePlatform(p)}
                className={`text-xs px-3 py-1.5 rounded-xl font-semibold border transition-all ${targetPlatforms.includes(p) ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40" : "bg-white/5 text-slate-400 border-white/10 hover:border-white/20"}`}>
                {p}
              </button>
            ))}
          </div>
        </div>

        <button disabled={loading || !targetPlatforms.length} className="sheryians-btn-primary w-full flex justify-center items-center gap-2 p-3.5 rounded-xl text-sm font-bold disabled:opacity-60">
          {loading ? <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Send className="w-5 h-5" />}
          Repurpose Content
        </button>
      </form>

      <div className="sheryians-card w-full p-4 sm:p-6 rounded-2xl flex flex-col" >
        <div className="flex items-center gap-3 border-b border-white/10 pb-4 shrink-0">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h2 className="text-lg font-bold text-white">Repurposed Content</h2>
        </div>
        <div className="mt-4 flex-1 overflow-hidden">
          <StreamResult content={output} loading={loading} resultRef={resultRef} accentColor="cyan" emptyIcon={RefreshCw} emptyText="Paste content & select platforms to repurpose" />
        </div>
      </div>
    </div>
  );
};

export default RepurposeContent;
