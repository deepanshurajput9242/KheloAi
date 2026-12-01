import React, { useState } from "react";
import { Linkedin, Send, Sparkles } from "lucide-react";
import { useStream } from "../../hooks/useStream";
import StreamResult from "../../components/ui/StreamResult";

const tones = ["Professional", "Inspirational", "Storytelling", "Bold", "Casual"];

const LinkedInPost = () => {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("Storytelling");
  const { content, loading, generate, resultRef } = useStream("/api/social/linkedin/post");

  const onSubmit = (e) => {
    e.preventDefault();
    generate({ topic, tone });
  };

  return (
    <div className="p-3 sm:p-6 md:p-8 flex flex-col items-center gap-6 w-full max-w-5xl lg:max-w-6xl mx-auto">
      <form onSubmit={onSubmit} className="sheryians-card w-full p-4 sm:p-6 rounded-2xl space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-600/30 flex items-center justify-center">
            <Linkedin className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">LinkedIn Post Writer</h1>
            <p className="text-xs text-slate-400">Viral posts with hooks, story & CTA</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Post Topic</label>
          <input value={topic} onChange={e => setTopic(e.target.value)} required
            className="sheryians-input w-full p-3 text-sm rounded-xl"
            placeholder="e.g. Lessons from my first startup, Why I quit my 9-5..." />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Tone</label>
          <div className="flex flex-wrap gap-2">
            {tones.map(t => (
              <button type="button" key={t} onClick={() => setTone(t)}
                className={`text-xs px-3 py-1.5 rounded-xl font-semibold border transition-all ${tone === t ? "bg-blue-600/20 text-blue-300 border-blue-600/40" : "bg-white/5 text-slate-400 border-white/10 hover:border-white/20"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <button disabled={loading} className="sheryians-btn-primary w-full flex justify-center items-center gap-2 p-3.5 rounded-xl text-sm font-bold disabled:opacity-60">
          {loading ? <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Send className="w-5 h-5" />}
          Write Post
        </button>
      </form>

      <div className="sheryians-card w-full p-4 sm:p-6 rounded-2xl flex flex-col" >
        <div className="flex items-center gap-3 border-b border-white/10 pb-4 shrink-0">
          <Sparkles className="w-5 h-5 text-blue-400" />
          <h2 className="text-lg font-bold text-white">Generated Post</h2>
        </div>
        <div className="mt-4 flex-1 overflow-hidden">
          <StreamResult content={content} loading={loading} resultRef={resultRef} accentColor="blue" emptyIcon={Linkedin} emptyText='Enter topic & tone then click "Write Post"' />
        </div>
      </div>
    </div>
  );
};

export default LinkedInPost;
