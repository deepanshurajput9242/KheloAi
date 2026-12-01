import React, { useState, useRef, useEffect } from "react";
import { Edit, Sparkles, Send } from "lucide-react";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";
import Markdown from "react-markdown";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const articleLength = [
  { length: 800,  text: "Short (500-800 words)" },
  { length: 1200, text: "Medium (800-1200 words)" },
  { length: 1600, text: "Long (1200+ words)" },
];

const WriteArticle = () => {
  const [selectedLength, setSelectedLength] = useState(articleLength[0]);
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
      const prompt = `Write an article about "${input}" in ${selectedLength.text}`;
      const token = await getToken();

      const response = await fetch(`${BASE_URL}/api/ai/generate-article`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt, length: selectedLength.length }),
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
            console.error(e);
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
      {/* Config Panel */}
      <form
        onSubmit={onSubmitHandler}
        className="sheryians-card w-full p-4 sm:p-6 rounded-2xl space-y-5"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">Article Configuration</h1>
            <p className="text-xs text-slate-400">Configure topic &amp; length for AI article generation</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Article Topic</label>
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            className="sheryians-input w-full p-3 text-sm rounded-xl"
            placeholder="e.g. The future of artificial intelligence in healthcare..."
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Article Length</label>
          <div className="flex gap-2 flex-wrap">
            {articleLength.map((item, i) => (
              <button
                type="button"
                key={i}
                onClick={() => setSelectedLength(item)}
                className={`text-xs px-4 py-2 rounded-xl cursor-pointer transition-all font-semibold border ${
                  selectedLength.text === item.text
                    ? "bg-blue-500/20 text-blue-400 border-blue-500/40 shadow-lg shadow-blue-500/10"
                    : "bg-white/5 text-slate-400 border-white/10 hover:border-white/20"
                }`}
              >
                {item.text}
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
          Generate Article
        </button>
      </form>

      {/* Result Panel */}
      <div className="sheryians-card w-full p-4 sm:p-6 rounded-2xl flex flex-col" >
        <div className="flex items-center gap-3 border-b border-white/10 pb-4 shrink-0">
          <Edit className="w-5 h-5 text-blue-400" />
          <h1 className="text-lg font-bold text-white tracking-tight">Generated Article</h1>
        </div>

        {!content && !loading ? (
          <div className="flex-1 flex justify-center items-center">
            <div className="text-center text-slate-500 p-6 space-y-3">
              <Edit className="w-10 h-10 opacity-30 mx-auto" />
              <p className="text-sm font-medium">Enter a topic and click "Generate Article" to start</p>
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
                <span className="inline-block w-0.5 h-4 bg-blue-400 animate-pulse ml-0.5 align-middle" />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WriteArticle;
