import React, { useState } from "react";
import { Code, Send, Sparkles, Terminal } from "lucide-react";
import toast from "react-hot-toast";
import StreamResult from "../../components/ui/StreamResult";
import SocialPreview from "../../components/ui/SocialPreview";
import { useStream } from "../../hooks/useStream";

const SAMPLE_CODE = `// Quick Fibonacci Optimization Example
function fibonacci(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;

  memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo);
  return memo[n];
}`;

const CodeToPostPage = () => {
  const [codeSnippet, setCodeSnippet] = useState("");
  const [platform, setPlatform] = useState("linkedin");
  const [viewMode, setViewMode] = useState("preview"); // 'preview' | 'text'

  const { content: result, loading, generate } = useStream("/api/social/creator/code-to-post");

  const handlePasteSample = () => {
    setCodeSnippet(SAMPLE_CODE);
    toast.success("Sample code loaded!");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!codeSnippet.trim()) {
      toast.error("Please paste a code snippet first.");
      return;
    }
    
    // Switch to preview mode when they submit for the cool effect
    setViewMode("preview");
    
    generate({ codeSnippet, platform });
  };

  return (
    <div className="p-3 sm:p-6 md:p-8 flex flex-col items-center gap-6 w-full max-w-5xl lg:max-w-6xl mx-auto">
      {/* Top Input Form (Claude/Gemini Style) */}
      <form onSubmit={handleSubmit} className="sheryians-card w-full p-4 sm:p-6 rounded-2xl space-y-4 sm:space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#e8602e]/10 border border-[#e8602e]/30 flex items-center justify-center shrink-0">
              <Code className="w-4 h-4 sm:w-5 sm:h-5 text-[#e8602e]" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-white">Code-to-Viral-Post</h1>
              <p className="text-[11px] sm:text-xs text-slate-400">Senior Engineer code review & post generator</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePasteSample}
            className="text-[10px] sm:text-[11px] font-semibold text-[#e8602e] hover:underline flex items-center gap-1 bg-[#e8602e]/10 border border-[#e8602e]/20 px-2 sm:px-2.5 py-1 rounded-lg cursor-pointer shrink-0"
          >
            <Terminal className="w-3 h-3" /> <span className="hidden xs:inline">Sample Code</span><span className="xs:hidden">Sample</span>
          </button>
        </div>

        {/* Platform Selection */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Target Platform</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setPlatform("linkedin")}
              className={`text-[11px] sm:text-xs p-2.5 rounded-xl font-semibold border transition-all flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer ${
                platform === "linkedin"
                  ? "bg-[#0a66c2]/20 text-white border-[#0a66c2]/50"
                  : "bg-white/5 text-slate-400 border-white/10 hover:border-white/20"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#0a66c2] shrink-0" /> LinkedIn
            </button>

            <button
              type="button"
              onClick={() => setPlatform("x")}
              className={`text-[11px] sm:text-xs p-2.5 rounded-xl font-semibold border transition-all flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer ${
                platform === "x"
                  ? "bg-white/20 text-white border-white/40"
                  : "bg-white/5 text-slate-400 border-white/10 hover:border-white/20"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-white shrink-0" /> X (Twitter)
            </button>
          </div>
        </div>

        {/* Code Input */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Code Snippet</label>
          <textarea
            value={codeSnippet}
            onChange={(e) => setCodeSnippet(e.target.value)}
            required
            className="sheryians-input w-full p-3 text-xs font-mono rounded-xl h-36 sm:h-44 leading-relaxed resize-none"
            placeholder="// Paste your code snippet here..."
          />
        </div>

        {/* Generate Button */}
        <button
          disabled={loading}
          className="sheryians-btn-primary w-full flex justify-center items-center gap-2 p-3.5 rounded-xl text-xs sm:text-sm font-bold disabled:opacity-60 cursor-pointer"
        >
          {loading ? (
            <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
          ) : (
            <Send className="w-4 h-4 sm:w-5 sm:h-5" />
          )}
          Generate Post
        </button>
      </form>

      {/* Output Area Directly Below Form (Gemini / Claude Style) */}
      <div className="sheryians-card w-full p-3 sm:p-6 rounded-2xl flex flex-col space-y-3 sm:space-y-4">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between border-b border-white/10 pb-3 gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#e8602e] shrink-0" />
            <h2 className="text-sm sm:text-lg font-bold text-white truncate">Generated Content</h2>
          </div>

          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 shrink-0 ml-auto sm:ml-0">
            <button
              type="button"
              onClick={() => setViewMode("preview")}
              className={`text-[10px] sm:text-[11px] font-bold px-2 sm:px-3 py-1 rounded-lg transition-all cursor-pointer ${
                viewMode === "preview" ? "bg-[#e8602e] text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Mockup
            </button>
            <button
              type="button"
              onClick={() => setViewMode("text")}
              className={`text-[10px] sm:text-[11px] font-bold px-2 sm:px-3 py-1 rounded-lg transition-all cursor-pointer ${
                viewMode === "text" ? "bg-[#e8602e] text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Raw Text
            </button>
          </div>
        </div>

        {/* Result Area */}
        <div className="flex-1 flex flex-col">
          {viewMode === "preview" ? (
            <SocialPreview content={result} platform={platform} />
          ) : (
            <StreamResult content={result} loading={loading} />
          )}
        </div>
      </div>
    </div>
  );
};

export default CodeToPostPage;
