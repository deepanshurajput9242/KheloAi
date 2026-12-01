import React, { useState } from "react";
import { Youtube, Send, Sparkles } from "lucide-react";
import { useStream } from "../../hooks/useStream";
import StreamResult from "../../components/ui/StreamResult";

const styles = ["Educational", "Entertaining", "Documentary", "Tutorial", "Motivational", "Interview"];
const durations = ["5 minutes", "10 minutes", "15 minutes", "20 minutes"];

const YouTubeScript = () => {
  const [topic, setTopic] = useState("");
  const [style, setStyle] = useState("Educational");
  const [duration, setDuration] = useState("10 minutes");
  const { content, loading, generate, resultRef } = useStream("/api/social/youtube/script");

  const onSubmit = (e) => {
    e.preventDefault();
    generate({ topic, style, duration });
  };

  return (
    <div className="p-3 sm:p-6 md:p-8 flex flex-col items-center gap-6 w-full max-w-5xl lg:max-w-6xl mx-auto">
      <form onSubmit={onSubmit} className="sheryians-card w-full p-4 sm:p-6 rounded-2xl space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center">
            <Youtube className="w-5 h-5 text-red-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">YouTube Script Writer</h1>
            <p className="text-xs text-slate-400">Full video scripts with hook, body & outro</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Video Topic</label>
          <input value={topic} onChange={e => setTopic(e.target.value)} required
            className="sheryians-input w-full p-3 text-sm rounded-xl"
            placeholder="e.g. How to build a SaaS in 30 days, Morning routine tips..." />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Video Style</label>
          <div className="flex flex-wrap gap-2">
            {styles.map(s => (
              <button type="button" key={s} onClick={() => setStyle(s)}
                className={`text-xs px-3 py-1.5 rounded-xl font-semibold border transition-all ${style === s ? "bg-red-500/20 text-red-300 border-red-500/40" : "bg-white/5 text-slate-400 border-white/10 hover:border-white/20"}`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Duration</label>
          <div className="flex flex-wrap gap-2">
            {durations.map(d => (
              <button type="button" key={d} onClick={() => setDuration(d)}
                className={`text-xs px-3 py-1.5 rounded-xl font-semibold border transition-all ${duration === d ? "bg-red-500/20 text-red-300 border-red-500/40" : "bg-white/5 text-slate-400 border-white/10 hover:border-white/20"}`}>
                {d}
              </button>
            ))}
          </div>
        </div>

        <button disabled={loading} className="sheryians-btn-primary w-full flex justify-center items-center gap-2 p-3.5 rounded-xl text-sm font-bold disabled:opacity-60">
          {loading ? <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Send className="w-5 h-5" />}
          Write Script
        </button>
      </form>

      <div className="sheryians-card w-full p-4 sm:p-6 rounded-2xl flex flex-col" >
        <div className="flex items-center gap-3 border-b border-white/10 pb-4 shrink-0">
          <Sparkles className="w-5 h-5 text-red-400" />
          <h2 className="text-lg font-bold text-white">Video Script</h2>
        </div>
        <div className="mt-4 flex-1 overflow-hidden">
          <StreamResult content={content} loading={loading} resultRef={resultRef} accentColor="red" emptyIcon={Youtube} emptyText='Enter topic, style & duration then click "Write Script"' />
        </div>
      </div>
    </div>
  );
};

export default YouTubeScript;
