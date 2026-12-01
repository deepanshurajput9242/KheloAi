import React, { useState } from "react";
import Markdown from "react-markdown";
import { ChevronDown, ChevronUp, Clock } from "lucide-react";

const badgeStyles = {
  article:         "bg-blue-500/10 text-blue-400 border-blue-500/30",
  "blog-title":    "bg-purple-500/10 text-purple-400 border-purple-500/30",
  image:           "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  "resume-review": "bg-[#e8602e]/10 text-[#ff8c5a] border-[#e8602e]/30",
};

const typeLabel = {
  article:         "Article",
  "blog-title":    "Blog Title",
  image:           "Image",
  "resume-review": "Resume",
};

const CreationItem = ({ item }) => {
  const [expanded, setExpanded] = useState(false);
  const badgeStyle = badgeStyles[item.type] || badgeStyles.article;

  return (
    <div
      onClick={() => setExpanded(!expanded)}
      className="sheryians-card p-4 sm:p-5 rounded-2xl cursor-pointer transition-all duration-200 hover:border-white/20"
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        {/* Left: prompt + date */}
        <div className="min-w-0 flex-1 space-y-1.5">
          <h2 className="font-semibold text-slate-100 text-sm leading-snug line-clamp-2">
            {item.prompt}
          </h2>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <Clock className="w-3 h-3 shrink-0" />
            <span>
              {new Date(item.created_at).toLocaleDateString(undefined, {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
        </div>

        {/* Right: badge + chevron */}
        <div className="flex items-center gap-2 shrink-0">
          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${badgeStyle}`}>
            {typeLabel[item.type] || item.type}
          </span>
          <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
            {expanded ? (
              <ChevronUp className="w-3.5 h-3.5 text-slate-300" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-slate-300" />
            )}
          </div>
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div className="mt-4 pt-4 border-t border-white/10">
          {item.type === "image" ? (
            <div className="relative overflow-hidden rounded-xl border border-white/10 max-w-sm">
              <img
                src={item.content}
                alt="generated visual"
                className="w-full object-cover"
              />
            </div>
          ) : (
            <div className="max-h-80 overflow-y-auto text-slate-200 text-sm leading-relaxed bg-[#08080a] p-4 rounded-xl border border-white/5">
              <div className="reset-tw prose prose-invert prose-sm max-w-none">
                <Markdown>{item.content}</Markdown>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CreationItem;
