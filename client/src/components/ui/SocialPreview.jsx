import React from "react";
import ReactMarkdown from "react-markdown";
import { MessageCircle, Heart, Repeat, Share, Send, MoreHorizontal, Bookmark, ThumbsUp, Sparkles, Code2 } from "lucide-react";
import { useUser } from "@clerk/clerk-react";

/**
 * SocialPreview Component
 * Renders a pixel-perfect mockup of a Twitter (X) Thread or LinkedIn post.
 * Includes code block syntax highlighting support via ReactMarkdown.
 */
const SocialPreview = ({ content, platform }) => {
  const { user } = useUser();

  const samplePreviewText = platform === "linkedin"
    ? `**Senior Staff Code Review:**\n\nOptimizing recursive functions using **memoization** can drop complexity from O(2ⁿ) down to O(n)!\n\n\`\`\`javascript\nconst memo = {};\nfunction fib(n) {\n  if (n in memo) return memo[n];\n  if (n <= 1) return n;\n  return memo[n] = fib(n - 1) + fib(n - 2);\n}\n\`\`\`\n\nHere are 3 key takeaways for your next system architecture review...`
    : `**1/4 Code Review Breakdown:**\n\nAre you still calculating Fibonacci recursively without caching?\n\nHere is how 3 lines of code can make your React app 100x faster:\n\n\`\`\`typescript\nconst memoizedFib = useMemo(() => fib(40), []);\n\`\`\`\n\n#ReactJS #WebDev #CleanCode`;

  const displayContent = content || samplePreviewText;
  const isPlaceholder = !content;

  return (
    <div className="w-full h-full bg-[#111118] border border-white/10 rounded-2xl overflow-hidden flex flex-col shadow-2xl relative">
      {/* Top Header Status */}
      <div className="flex items-center justify-between border-b border-white/10 bg-white/5 p-2.5 sm:p-3.5 px-3 sm:px-4 backdrop-blur-md gap-2">
        <div className="flex items-center gap-1.5 shrink-0">
          {platform === "linkedin" ? (
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-bold bg-[#0a66c2]/20 text-[#388bfd] border border-[#0a66c2]/30 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0a66c2] animate-pulse shrink-0" /> LinkedIn Preview
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-bold bg-white/10 text-slate-200 border border-white/20 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shrink-0" /> X (Twitter) Preview
            </span>
          )}
        </div>

        {isPlaceholder && (
          <span className="text-[10px] sm:text-[11px] font-medium text-slate-400 flex items-center gap-1 whitespace-nowrap text-right shrink-0">
            <Sparkles className="w-3 h-3 text-[#e8602e] shrink-0" /> <span className="hidden xs:inline">Live Mockup Sample</span><span className="xs:hidden">Sample</span>
          </span>
        )}
      </div>

      {/* Mockup Container */}
      <div className="flex-1 overflow-y-auto p-2 sm:p-6 custom-scrollbar bg-gradient-to-b from-transparent to-black/30">
        {platform === "linkedin" ? (
          // --- LINKEDIN DARK MODE MOCK ---
          <div className={`bg-[#1b1f23] border border-slate-700/70 rounded-xl text-white shadow-2xl overflow-hidden max-w-full sm:max-w-[480px] mx-auto text-[12px] sm:text-[13px] transition-all duration-300 ${isPlaceholder ? "opacity-75 blur-[0.3px]" : "opacity-100"}`}>
            {/* Post Header */}
            <div className="p-2.5 sm:p-3.5 pb-1 flex items-start justify-between border-b border-slate-800/80">
              <div className="flex gap-2 sm:gap-2.5">
                <img src={user?.imageUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"} alt="avatar" className="w-9 h-9 sm:w-11 sm:h-11 rounded-full object-cover ring-2 ring-[#0a66c2]/40 shrink-0" />
                <div className="leading-tight min-w-0">
                  <p className="font-bold text-[13px] sm:text-[14px] text-white hover:text-[#70b5f9] cursor-pointer hover:underline truncate">{user?.fullName || "Anshitva Vatts"}</p>
                  <p className="text-slate-400 text-[10px] sm:text-[11px] truncate max-w-[150px] xs:max-w-[200px] sm:max-w-[260px]">Senior Software Engineer • Building AI Tools</p>
                  <p className="text-slate-500 text-[10px] flex items-center gap-1 mt-0.5">Just now • 🌐</p>
                </div>
              </div>
              <MoreHorizontal className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 cursor-pointer shrink-0" />
            </div>

            {/* Post Content */}
            <div className="p-2.5 sm:p-3.5 pt-2.5 sm:pt-3 text-slate-200 leading-relaxed social-preview-markdown font-sans">
              <ReactMarkdown>{displayContent}</ReactMarkdown>
            </div>

            {/* Post Stats */}
            <div className="px-2.5 sm:px-3.5 py-2 border-t border-b border-slate-800 flex items-center justify-between text-slate-400 text-[10px] sm:text-[11px]">
              <div className="flex items-center gap-1 truncate">
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#0a66c2] flex items-center justify-center shrink-0"><ThumbsUp className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-white" /></span>
                <span className="font-medium text-slate-300 truncate">You and 142 creators</span>
              </div>
              <div className="flex gap-1.5 sm:gap-2 text-slate-400 shrink-0">
                <span>28 comments</span>
                <span>•</span>
                <span>14 reposts</span>
              </div>
            </div>

            {/* Post Actions */}
            <div className="px-1 sm:px-2 py-1 flex justify-between bg-[#16191d]">
              <button className="flex-1 flex items-center justify-center gap-1 py-1.5 sm:py-2 hover:bg-slate-800/80 rounded-md text-slate-300 font-semibold text-[11px] sm:text-[12px] transition-colors">
                <ThumbsUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" /> <span className="hidden xs:inline">Like</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-1 py-1.5 sm:py-2 hover:bg-slate-800/80 rounded-md text-slate-300 font-semibold text-[11px] sm:text-[12px] transition-colors">
                <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" /> <span className="hidden xs:inline">Comment</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-1 py-1.5 sm:py-2 hover:bg-slate-800/80 rounded-md text-slate-300 font-semibold text-[12px] transition-colors">
                <Repeat className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" /> <span className="hidden xs:inline">Repost</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-1 py-1.5 sm:py-2 hover:bg-slate-800/80 rounded-md text-slate-300 font-semibold text-[11px] sm:text-[12px] transition-colors">
                <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" /> <span className="hidden xs:inline">Send</span>
              </button>
            </div>
          </div>
        ) : (
          // --- TWITTER / X UI MOCK ---
          <div className={`bg-black border border-slate-800 rounded-xl text-white shadow-2xl overflow-hidden max-w-full sm:max-w-[480px] mx-auto text-[13px] transition-all duration-300 ${isPlaceholder ? "opacity-75 blur-[0.3px]" : "opacity-100"}`}>
            <div className="p-3 sm:p-4 flex gap-2.5 sm:gap-3">
              <img src={user?.imageUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"} alt="avatar" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover ring-1 ring-white/20 cursor-pointer shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[13px] sm:text-[14px] truncate">
                    <span className="font-bold text-white hover:underline cursor-pointer truncate">{user?.fullName || "Anshitva Vatts"}</span>
                    <span className="text-slate-500 text-[11px] sm:text-xs truncate">@{user?.firstName?.toLowerCase() || "anshitva"} • 1m</span>
                  </div>
                  <MoreHorizontal className="w-4 h-4 text-slate-500 cursor-pointer shrink-0" />
                </div>
                
                {/* Post Content */}
                <div className="mt-1.5 text-[13px] sm:text-[14px] leading-relaxed text-slate-100 social-preview-markdown">
                  <ReactMarkdown>{displayContent}</ReactMarkdown>
                </div>

                {/* Actions */}
                <div className="flex justify-between items-center text-slate-500 mt-3 sm:mt-4 max-w-[380px] pt-2 border-t border-slate-900 text-[11px] sm:text-[12px]">
                  <div className="flex items-center gap-1 hover:text-blue-400 cursor-pointer transition-colors group">
                    <div className="p-1 group-hover:bg-blue-400/10 rounded-full"><MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                    <span>24</span>
                  </div>
                  <div className="flex items-center gap-1 hover:text-green-400 cursor-pointer transition-colors group">
                    <div className="p-1 group-hover:bg-green-400/10 rounded-full"><Repeat className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                    <span>18</span>
                  </div>
                  <div className="flex items-center gap-1 hover:text-pink-500 cursor-pointer transition-colors group">
                    <div className="p-1 group-hover:bg-pink-500/10 rounded-full"><Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                    <span>142</span>
                  </div>
                  <div className="flex items-center gap-1 hover:text-blue-400 cursor-pointer transition-colors group">
                    <div className="p-1 group-hover:bg-blue-400/10 rounded-full"><Share className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                    <span>3.4k</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SocialPreview;
