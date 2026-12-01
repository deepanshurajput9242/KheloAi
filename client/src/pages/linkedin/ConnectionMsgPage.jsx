import React, { useState } from "react";
import { UserPlus, Send, Sparkles } from "lucide-react";
import { useStream } from "../../hooks/useStream";
import StreamResult from "../../components/ui/StreamResult";

const ConnectionMsg = () => {
  const [name, setName] = useState("");
  const [reason, setReason] = useState("");
  const [commonGround, setCommonGround] = useState("");
  const { content, loading, generate, resultRef } = useStream("/api/social/linkedin/connection-msg");

  const onSubmit = (e) => {
    e.preventDefault();
    generate({ name, reason, commonGround });
  };

  return (
    <div className="p-3 sm:p-6 md:p-8 flex flex-col items-center gap-6 w-full max-w-5xl lg:max-w-6xl mx-auto">
      <form onSubmit={onSubmit} className="sheryians-card w-full p-4 sm:p-6 rounded-2xl space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-600/30 flex items-center justify-center">
            <UserPlus className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">Connection Message</h1>
            <p className="text-xs text-slate-400">Personalized LinkedIn connection notes</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Their Name / Role</label>
          <input value={name} onChange={e => setName(e.target.value)} required
            className="sheryians-input w-full p-3 text-sm rounded-xl" placeholder="e.g. Sarah — Product Manager at Google" />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Why Connect?</label>
          <input value={reason} onChange={e => setReason(e.target.value)} required
            className="sheryians-input w-full p-3 text-sm rounded-xl" placeholder="e.g. Interested in product design insights" />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Common Ground (optional)</label>
          <input value={commonGround} onChange={e => setCommonGround(e.target.value)}
            className="sheryians-input w-full p-3 text-sm rounded-xl" placeholder="e.g. Both went to IIT, both love AI" />
        </div>

        <button disabled={loading} className="sheryians-btn-primary w-full flex justify-center items-center gap-2 p-3.5 rounded-xl text-sm font-bold disabled:opacity-60">
          {loading ? <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Send className="w-5 h-5" />}
          Generate Messages
        </button>
      </form>

      <div className="sheryians-card w-full p-4 sm:p-6 rounded-2xl flex flex-col" >
        <div className="flex items-center gap-3 border-b border-white/10 pb-4 shrink-0">
          <Sparkles className="w-5 h-5 text-blue-400" />
          <h2 className="text-lg font-bold text-white">Connection Messages</h2>
        </div>
        <div className="mt-4 flex-1 overflow-hidden">
          <StreamResult content={content} loading={loading} resultRef={resultRef} accentColor="blue" emptyIcon={UserPlus} emptyText="Fill in the details to generate personalized messages" />
        </div>
      </div>
    </div>
  );
};

export default ConnectionMsg;
