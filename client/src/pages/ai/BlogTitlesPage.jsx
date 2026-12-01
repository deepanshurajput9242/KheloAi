import { Hash, Sparkles, Send } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import toast from "react-hot-toast";
import Markdown from "react-markdown";
import { useAuth } from "@clerk/clerk-react";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const blogCategories = ["General","Technology","Business","Health","Lifestyle","Education","Travel","Food"];

const BlogTitles = () => {
  const [selectedCategory, setSelectedCategory] = useState("General");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");
  const { getToken } = useAuth();
  const resultRef = useRef(null);

  // Auto-scroll as content streams in
  useEffect(() => {
    if (resultRef.current) {
      resultRef.current.scrollTop = resultRef.current.scrollHeight;
    }
  }, [content]);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setContent("");
      const prompt = `Generate blog titles for the keyword "${input}" in the category ${selectedCategory}`;
      const token = await getToken();

      const response = await fetch(`${BASE_URL}/api/ai/generate-blog-title`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        const err = await response.json();
        toast.error(err.message || "Something went wrong");
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop(); // keep incomplete last line

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const raw = line.slice(6).trim();
          if (raw === "[DONE]") break;
          try {
            const parsed = JSON.parse(raw);
            if (parsed.error) { toast.error(parsed.error); break; }
            if (parsed.token) setContent((prev) => prev + parsed.token);
          } catch (e) {
            console.error("Error parsing stream chunk:", e);
          }
        }
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full overflow-y-scroll p-6 sm:p-8 flex items-start flex-wrap gap-6">
      <form
        onSubmit={onSubmitHandler}
        className="sheryians-card w-full p-4 sm:p-6 rounded-2xl space-y-5"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">AI Title Generator</h1>
            <p className="text-xs text-slate-400">Generate viral blog titles from keywords</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Target Keyword</label>
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            className="sheryians-input w-full p-3 text-sm rounded-xl"
            placeholder="e.g. Next.js 15, AI Web Development..."
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Category</label>
          <div className="flex gap-2 flex-wrap">
            {blogCategories.map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => setSelectedCategory(item)}
                className={`text-xs px-3.5 py-1.5 rounded-xl cursor-pointer transition-all font-semibold border ${
                  selectedCategory === item
                    ? "bg-purple-500/20 text-purple-300 border-purple-500/40 shadow-lg shadow-purple-500/10"
                    : "bg-white/5 text-slate-400 border-white/10 hover:border-white/20"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <button
          disabled={loading}
          className="sheryians-btn-primary w-full flex justify-center items-center gap-2 p-3.5 rounded-xl text-sm font-bold cursor-pointer transition-all disabled:opacity-60"
        >
          {loading ? (
            <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
          ) : (
            <Send className="w-5 h-5" />
          )}
          Generate Title
        </button>
      </form>

      <div className="sheryians-card w-full p-4 sm:p-6 rounded-2xl flex flex-col" >
        <div className="flex items-center gap-3 border-b border-white/10 pb-4 shrink-0">
          <Hash className="w-5 h-5 text-purple-400" />
          <h1 className="text-lg font-bold text-white tracking-tight">Generated Titles</h1>
        </div>

        {!content && !loading ? (
          <div className="flex-1 flex justify-center items-center">
            <div className="text-center text-slate-500 p-6 space-y-3">
              <Hash className="w-10 h-10 opacity-30 mx-auto" />
              <p className="text-sm font-medium">Enter a keyword and click "Generate Title" to start</p>
            </div>
          </div>
        ) : (
          <div
            ref={resultRef}
            className="mt-4 flex-1 overflow-y-auto text-slate-200 text-sm leading-relaxed pr-2"
          >
            <div className="reset-tw prose prose-invert max-w-none">
              <Markdown>{content}</Markdown>
              {loading && (
                <span className="inline-block w-0.5 h-4 bg-purple-400 animate-pulse ml-0.5 align-middle" />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogTitles;
