import { Image, Sparkles, Send } from "lucide-react";
import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/clerk-react";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const imageStyle = ["Realistic","Ghibli style","Anime style","Cartoon style","Fantasy style","Realistic style","3D style","Portrait style"];

const GenerateImages = () => {
  const [selectedStyle, setSelectedStyle] = useState("Realistic");
  const [input, setInput] = useState("");
  const [publish, setPublish] = useState(false);
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");
  const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const prompt = `Generate an image of ${input} in the style ${selectedStyle}`;
      const { data } = await axios.post(
        "/api/ai/generate-image",
        { prompt, publish },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );
      if (data.success) setContent(data.content);
      else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  return (
    <div className="h-full overflow-y-scroll p-6 sm:p-8 flex items-start flex-wrap gap-6">
      <form
        onSubmit={onSubmitHandler}
        className="sheryians-card w-full p-4 sm:p-6 rounded-2xl space-y-5"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">AI Image Generator</h1>
            <p className="text-xs text-slate-400">Generate high quality AI visuals from text</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Describe Your Image</label>
          <textarea
            onChange={(e) => setInput(e.target.value)}
            value={input}
            rows={4}
            className="sheryians-input w-full p-3 text-sm rounded-xl resize-none"
            placeholder="e.g. A futuristic cyberpunk hacker in Tokyo at night, detailed 8k..."
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Style</label>
          <div className="flex gap-2 flex-wrap">
            {imageStyle.map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => setSelectedStyle(item)}
                className={`text-xs px-3.5 py-1.5 rounded-xl cursor-pointer transition-all font-semibold border ${
                  selectedStyle === item
                    ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-lg shadow-emerald-500/10"
                    : "bg-white/5 text-slate-400 border-white/10 hover:border-white/20"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 py-1">
          <label className="relative cursor-pointer">
            <input
              type="checkbox"
              onChange={(e) => setPublish(e.target.checked)}
              checked={publish}
              className="sr-only peer"
            />
            <div className="w-10 h-6 bg-white/10 rounded-full peer-checked:bg-[#e8602e] transition" />
            <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-4" />
          </label>
          <p className="text-xs font-semibold text-slate-300">Publish this image to Community Showcase</p>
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
          Generate Image
        </button>
      </form>

      <div className="sheryians-card w-full p-4 sm:p-6 rounded-2xl flex flex-col min-h-[420px]">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <Image className="w-5 h-5 text-emerald-400" />
          <h1 className="text-lg font-bold text-white tracking-tight">Generated Image</h1>
        </div>

        {!content ? (
          <div className="flex-1 flex justify-center items-center">
            <div className="text-center text-slate-500 p-6 space-y-3">
              <Image className="w-10 h-10 opacity-30 mx-auto" />
              <p className="text-sm font-medium">Describe an image and click "Generate Image" to start</p>
            </div>
          </div>
        ) : (
          <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
            <img src={content} alt="generated image" className="w-full object-cover" />
          </div>
        )}
      </div>
    </div>
  );
};

export default GenerateImages;
