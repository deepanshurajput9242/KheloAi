import React, { useState } from "react";
import { CalendarDays, Send, Sparkles } from "lucide-react";
import { useStream } from "../../hooks/useStream";
import StreamResult from "../../components/ui/StreamResult";

const platformOptions = ["Instagram", "LinkedIn", "YouTube", "X (Twitter)", "All Platforms"];

const ContentCalendar = () => {
  const [niche, setNiche] = useState("");
  const [goal, setGoal] = useState("");
  const [platforms, setPlatforms] = useState(["Instagram"]);
  const { content, loading, generate, resultRef } = useStream("/api/social/creator/content-calendar");

  const togglePlatform = (p) => {
    setPlatforms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!platforms.length) return;
    generate({ niche, platforms: platforms.join(", "), goal });
  };

  return (
    <div className="p-3 sm:p-6 md:p-8 flex flex-col items-center gap-6 w-full max-w-5xl lg:max-w-6xl mx-auto">
      <form onSubmit={onSubmit} className="sheryians-card w-full p-4 sm:p-6 rounded-2xl space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#e8602e]/10 border border-[#e8602e]/30 flex items-center justify-center">
            <CalendarDays className="w-5 h-5 text-[#ff8c5a]" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">Content Calendar</h1>
            <p className="text-xs text-slate-400">30-day posting plan for your niche</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Your Niche</label>
          <input value={niche} onChange={e => setNiche(e.target.value)} required
            className="sheryians-input w-full p-3 text-sm rounded-xl"
            placeholder="e.g. Personal finance, Fitness, Software development..." />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Goal</label>
          <input value={goal} onChange={e => setGoal(e.target.value)} required
            className="sheryians-input w-full p-3 text-sm rounded-xl"
            placeholder="e.g. Grow audience, drive leads, build authority..." />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Platforms</label>
          <div className="flex flex-wrap gap-2">
            {platformOptions.map(p => (
              <button type="button" key={p} onClick={() => togglePlatform(p)}
                className={`text-xs px-3 py-1.5 rounded-xl font-semibold border transition-all ${platforms.includes(p) ? "bg-[#e8602e]/20 text-[#ff8c5a] border-[#e8602e]/40" : "bg-white/5 text-slate-400 border-white/10 hover:border-white/20"}`}>
                {p}
              </button>
            ))}
          </div>
        </div>

        <button disabled={loading || !platforms.length} className="sheryians-btn-primary w-full flex justify-center items-center gap-2 p-3.5 rounded-xl text-sm font-bold disabled:opacity-60">
          {loading ? <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Send className="w-5 h-5" />}
          Generate Calendar
        </button>
      </form>

      <div className="sheryians-card w-full p-4 sm:p-6 rounded-2xl flex flex-col" >
        <div className="flex items-center gap-3 border-b border-white/10 pb-4 shrink-0">
          <Sparkles className="w-5 h-5 text-[#ff8c5a]" />
          <h2 className="text-lg font-bold text-white">30-Day Content Calendar</h2>
        </div>
        <div className="mt-4 flex-1 overflow-hidden">
          <StreamResult content={content} loading={loading} resultRef={resultRef} accentColor="orange" emptyIcon={CalendarDays} emptyText="Fill in niche, goal & platforms to generate your calendar" />
        </div>
      </div>
    </div>
  );
};

export default ContentCalendar;
