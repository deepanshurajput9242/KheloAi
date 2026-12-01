import React, { useState } from "react";
import { Zap, Send, Sparkles } from "lucide-react";
import { useStream } from "../../hooks/useStream";
import StreamResult from "../../components/ui/StreamResult";

const XThread = () => {
  const [topic, setTopic] = useState("");
  const [style, setStyle] = useState("Educational");
  const styles = ["Educational", "Storytelling", "Controversial", "Motivational", "How-to"];
  const { content, loading, generate, resultRef } = useStream("/api/social/x/thread");

  const onSubmit = (e) => {
    e.preventDefault();
    generate({ topic, style });
  };

  return (
    <div className="p-3 sm:p-6 md:p-8 flex flex-col items-center gap-6 w-full max-w-5xl lg:max-w-6xl mx-auto">
      <form onSubmit={onSubmit} className="sheryians-card w-full p-4 sm:p-6 rounded-2xl space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-500/10 border border-slate-500/30 flex items-center justify-center">
            <span className="text-slate-300 font-black text-lg leading-none">𝕏</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">X Thread Generator</h1>
            <p className="text-xs text-slate-400">10-post viral threads for X (formerly Twitter)</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Thread Topic</label>
          <input value={topic} onChange={e => setTopic(e.target.value)} required
            className="sheryians-input w-full p-3 text-sm rounded-xl"
            placeholder="e.g. How I grew to 50k followers, Lessons from building an app..." />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Style</label>
          <div className="flex flex-wrap gap-2">
            {styles.map(s => (
              <button type="button" key={s} onClick={() => setStyle(s)}
                className={`text-xs px-3 py-1.5 rounded-xl font-semibold border transition-all ${style === s ? "bg-slate-500/20 text-slate-200 border-slate-500/40" : "bg-white/5 text-slate-400 border-white/10 hover:border-white/20"}`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        <button disabled={loading} className="sheryians-btn-primary w-full flex justify-center items-center gap-2 p-3.5 rounded-xl text-sm font-bold disabled:opacity-60">
          {loading ? <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Send className="w-5 h-5" />}
          Generate Thread
        </button>
      </form>

      <div className="sheryians-card w-full p-4 sm:p-6 rounded-2xl flex flex-col" >
        <div className="flex items-center gap-3 border-b border-white/10 pb-4 shrink-0">
          <Sparkles className="w-5 h-5 text-slate-300" />
          <h2 className="text-lg font-bold text-white">Your Thread</h2>
        </div>
        <div className="mt-4 flex-1 overflow-hidden">
          <StreamResult content={content} loading={loading} resultRef={resultRef} accentColor="green" emptyIcon={Zap} emptyText='Enter a topic and click "Generate Thread"' />
        </div>
      </div>
    </div>
  );
};

export default XThread;
