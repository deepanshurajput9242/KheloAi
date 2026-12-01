import React, { useState } from "react";
import Markdown from "react-markdown";
import { Copy, Check } from "lucide-react";
import toast from "react-hot-toast";

/**
 * Reusable streaming result panel with instant Copy capability.
 */
const StreamResult = ({ content, loading, resultRef, accentColor = "blue", emptyIcon: EmptyIcon, emptyText }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!content) return;
    navigator.clipboard.writeText(content);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const cursorColor = {
    blue: "bg-blue-400",
    purple: "bg-purple-400",
    pink: "bg-pink-400",
    orange: "bg-orange-400",
    red: "bg-red-400",
    green: "bg-green-400",
    cyan: "bg-cyan-400",
  }[accentColor] || "bg-blue-400";

  return (
    <div className="flex-1 text-slate-200 text-sm leading-relaxed relative flex flex-col min-h-[220px]">
      {!content && !loading ? (
        <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 p-6 space-y-3 my-auto">
          {EmptyIcon && <EmptyIcon className="w-10 h-10 opacity-25 mx-auto" />}
          <p className="text-sm font-medium">{emptyText || "Fill in the form and click Generate"}</p>
        </div>
      ) : (
        <div className="relative flex-1 flex flex-col">
          {/* Top-Right Copy Button */}
          {content && (
            <div className="flex justify-end mb-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-white text-xs font-semibold transition-all cursor-pointer shadow-md"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#e8602e]" />}
                <span>{copied ? "Copied!" : "Copy Raw Text"}</span>
              </button>
            </div>
          )}

          <div ref={resultRef} className="flex-1 overflow-y-auto pr-1">
            <div className="prose prose-invert prose-sm max-w-none reset-tw">
              <Markdown>{content}</Markdown>
              {loading && (
                <span className={`inline-block w-0.5 h-4 ${cursorColor} animate-pulse ml-0.5 align-middle`} />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StreamResult;
