import React, { useState } from "react";
import { Video, Send, Sparkles } from "lucide-react";
import { useStream } from "../../hooks/useStream";
import StreamResult from "../../components/ui/StreamResult";

const durations = ["15", "30", "60", "90"];

const ReelScript = () => {
  const [topic, setTopic] = useState("");
  const [duration, setDuration] = useState("60");
  const { content, loading, generate, resultRef } = useStream("/api/social/instagram/reel-script");

  const onSubmit = (e) => {
    e.preventDefault();
    generate({ topic, duration });
  };

  return (
    <div className="p-3 sm:p-6 md:p-8 flex flex-col items-center gap-6 w-full max-w-5xl lg:max-w-6xl mx-auto">
      <form onSubmit={onSubmit} className="sheryians-card w-full p-4 sm:p-6 rounded-2xl space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center">
            <Video className="w-5 h-5 text-pink-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">Reel Script Writer</h1>
            <p className="text-xs text-slate-400">Viral scripts with hook, content & CTA</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Reel Topic</label>
          <input value={topic} onChange={e => setTopic(e.target.value)} required
            className="sheryians-input w-full p-3 text-sm rounded-xl"
            placeholder="e.g. 3 habits that changed my life, How I got 10k followers..." />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Duration (seconds)</label>
          <div className="flex gap-2 flex-wrap">
            {durations.map(d => (
              <button type="button" key={d} onClick={() => setDuration(d)}
                className={`text-xs px-4 py-2 rounded-xl font-semibold border transition-all ${duration === d ? "bg-pink-500/20 text-pink-300 border-pink-500/40" : "bg-white/5 text-slate-400 border-white/10 hover:border-white/20"}`}>
                {d}s
              </button>
            ))}
          </div>
        </div>

        <button disabled={loading} className="sheryians-btn-primary w-full flex justify-center items-center gap-2 p-3.5 rounded-xl text-sm font-bold disabled:opacity-60">
          {loading ? <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Send className="w-5 h-5" />}
          Generate Script
        </button>
      </form>

      <div className="sheryians-card w-full p-4 sm:p-6 rounded-2xl flex flex-col" >
        <div className="flex items-center gap-3 border-b border-white/10 pb-4 shrink-0">
          <Sparkles className="w-5 h-5 text-pink-400" />
          <h2 className="text-lg font-bold text-white">Your Reel Script</h2>
        </div>
        <div className="mt-4 flex-1 overflow-hidden">
          <StreamResult content={content} loading={loading} resultRef={resultRef} accentColor="pink" emptyIcon={Video} emptyText='Enter topic & duration then click "Generate Script"' />
        </div>
      </div>
    </div>
  );
};

export default ReelScript;
