import React, { useState } from "react";
import { Instagram, Send, Sparkles } from "lucide-react";
import { useStream } from "../../hooks/useStream";
import StreamResult from "../../components/ui/StreamResult";

const tones = ["Engaging", "Funny", "Inspirational", "Educational", "Promotional"];

const InstagramCaption = () => {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("Engaging");
  const { content, loading, generate, resultRef } = useStream("/api/social/instagram/caption");

  const onSubmit = (e) => {
    e.preventDefault();
    generate({ topic, tone });
  };

  return (
    <div className="p-3 sm:p-6 md:p-8 flex flex-col items-center gap-6 w-full max-w-5xl lg:max-w-6xl mx-auto">
      <form onSubmit={onSubmit} className="sheryians-card w-full p-4 sm:p-6 rounded-2xl space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center">
            <Instagram className="w-5 h-5 text-pink-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">Instagram Caption</h1>
            <p className="text-xs text-slate-400">AI-generated captions with hashtags & CTAs</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Post Topic</label>
          <input value={topic} onChange={e => setTopic(e.target.value)} required
            className="sheryians-input w-full p-3 text-sm rounded-xl"
            placeholder="e.g. Morning workout routine, Travel to Bali..." />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Tone</label>
          <div className="flex flex-wrap gap-2">
            {tones.map(t => (
              <button type="button" key={t} onClick={() => setTone(t)}
                className={`text-xs px-3 py-1.5 rounded-xl font-semibold border transition-all ${tone === t ? "bg-pink-500/20 text-pink-300 border-pink-500/40" : "bg-white/5 text-slate-400 border-white/10 hover:border-white/20"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <button disabled={loading} className="sheryians-btn-primary w-full flex justify-center items-center gap-2 p-3.5 rounded-xl text-sm font-bold disabled:opacity-60">
          {loading ? <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Send className="w-5 h-5" />}
          Generate Caption
        </button>
      </form>

      <div className="sheryians-card w-full p-4 sm:p-6 rounded-2xl flex flex-col" >
        <div className="flex items-center gap-3 border-b border-white/10 pb-4 shrink-0">
          <Sparkles className="w-5 h-5 text-pink-400" />
          <h2 className="text-lg font-bold text-white">Generated Caption</h2>
        </div>
        <div className="mt-4 flex-1 overflow-hidden">
          <StreamResult content={content} loading={loading} resultRef={resultRef} accentColor="pink" emptyIcon={Instagram} emptyText='Enter a topic and click "Generate Caption"' />
        </div>
      </div>
    </div>
  );
};

export default InstagramCaption;
