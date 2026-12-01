import React, { useState, useRef } from "react";
import { Image as ImageIcon, Send, Sparkles, Download, Crop } from "lucide-react";
import { useAuth, Protect } from "@clerk/clerk-react";
import axios from "axios";
import toast from "react-hot-toast";

const platforms = [
  { id: "youtube", name: "YouTube", aspect: 16/9, aspectClass: "aspect-video", label: "16:9 (1920x1080)" },
  { id: "instagram", name: "Instagram Feed", aspect: 4/5, aspectClass: "aspect-[4/5]", label: "4:5 (1080x1350)" },
  { id: "x", name: "X (Twitter)", aspect: 16/9, aspectClass: "aspect-video", label: "16:9 (1600x900)" },
  { id: "linkedin", name: "LinkedIn", aspect: 1.91/1, aspectClass: "aspect-[1.91/1]", label: "1.91:1 (1200x628)" },
  { id: "stories", name: "Stories/Reels", aspect: 9/16, aspectClass: "aspect-[9/16]", label: "9:16 (1080x1920)" },
];

const ThumbnailPage = () => {
  const [prompt, setPrompt] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState(platforms[0]);
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const { getToken } = useAuth();
  const canvasRef = useRef(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!prompt) return;

    setLoading(true);
    setImageUrl("");
    try {
      const { data } = await axios.post(
        "/api/ai/generate-image",
        { prompt, publish: false },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );
      if (data.success) {
        setImageUrl(data.content);
        toast.success("Thumbnail generated successfully!");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  const handleDownload = async () => {
    if (!imageUrl) return;

    // Create image object
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageUrl;

    img.onload = () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      // Original size (always 1024x1024 from our API)
      const srcWidth = img.width;
      const srcHeight = img.height;

      const targetAspect = selectedPlatform.aspect;
      
      let cropWidth, cropHeight, offsetX, offsetY;

      if (targetAspect > 1) {
        // Landscape (e.g. 16:9)
        cropWidth = srcWidth;
        cropHeight = srcWidth / targetAspect;
        offsetX = 0;
        offsetY = (srcHeight - cropHeight) / 2;
      } else {
        // Portrait (e.g. 9:16 or 4:5)
        cropHeight = srcHeight;
        cropWidth = srcHeight * targetAspect;
        offsetX = (srcWidth - cropWidth) / 2;
        offsetY = 0;
      }

      // Set canvas size to the cropped dimensions
      canvas.width = cropWidth;
      canvas.height = cropHeight;

      // Draw the cropped portion
      ctx.drawImage(
        img,
        offsetX, offsetY, cropWidth, cropHeight, // Source crop
        0, 0, cropWidth, cropHeight // Destination
      );

      // Trigger download
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${selectedPlatform.id}-thumbnail.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, "image/png");
    };

    img.onerror = () => {
      toast.error("Failed to load image for cropping.");
    };
  };

  return (
    <div className="p-3 sm:p-6 md:p-8 flex flex-col items-center gap-6 w-full max-w-5xl lg:max-w-6xl mx-auto">
      {/* Hidden canvas for cropping */}
      <canvas ref={canvasRef} style={{ display: "none" }} />

      <form onSubmit={onSubmit} className="sheryians-card w-full p-4 sm:p-6 rounded-2xl space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center">
            <ImageIcon className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">Thumbnail Generator</h1>
            <p className="text-xs text-slate-400">Generate visuals perfectly cropped for your platform</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Platform & Aspect Ratio</label>
          <div className="grid grid-cols-2 gap-2">
            {platforms.map(p => (
              <button
                type="button"
                key={p.id}
                onClick={() => setSelectedPlatform(p)}
                className={`text-xs px-3 py-2 rounded-xl font-semibold border transition-all text-left flex flex-col gap-0.5 ${
                  selectedPlatform.id === p.id
                    ? "bg-purple-500/20 text-purple-300 border-purple-500/40"
                    : "bg-white/5 text-slate-400 border-white/10 hover:border-white/20"
                }`}
              >
                <span>{p.name}</span>
                <span className="text-[10px] opacity-70">{p.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Thumbnail Prompt</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            required
            rows={4}
            className="sheryians-input w-full p-3 text-sm rounded-xl resize-none"
            placeholder="e.g. A futuristic city skyline at sunset, cyberpunk style, vibrant colors..."
          />
        </div>

        <button
          disabled={loading}
          className="sheryians-btn-primary w-full flex justify-center items-center gap-2 p-3.5 rounded-xl text-sm font-bold disabled:opacity-60"
        >
          {loading ? (
            <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
          ) : (
            <Send className="w-5 h-5" />
          )}
          Generate Thumbnail
        </button>
      </form>

      <div className="sheryians-card w-full p-4 sm:p-6 rounded-2xl flex flex-col min-h-[420px]">
        <div className="flex items-center justify-between border-b border-white/10 pb-4 shrink-0">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <h2 className="text-lg font-bold text-white">Preview & Crop</h2>
          </div>
          {imageUrl && (
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 transition-colors text-xs font-bold"
            >
              <Download className="w-3.5 h-3.5" />
              Download Cropped
            </button>
          )}
        </div>
        
        <div className="mt-6 flex-1 flex flex-col items-center justify-center">
          {!imageUrl && !loading && (
            <div className="flex flex-col items-center text-slate-500 opacity-60">
              <Crop className="w-12 h-12 mb-3" />
              <p className="text-sm font-semibold">Your cropped thumbnail will appear here</p>
            </div>
          )}
          
          {loading && (
            <div className="flex flex-col items-center text-purple-400">
              <div className="w-10 h-10 rounded-full border-2 border-purple-400/30 border-t-purple-400 animate-spin mb-4" />
              <p className="text-sm font-bold animate-pulse">Generating your masterpiece...</p>
            </div>
          )}
          
          {imageUrl && !loading && (
            <div className="w-full flex flex-col items-center gap-4">
              <div className="relative w-full max-w-[300px] border-2 border-dashed border-white/20 p-1 rounded-xl overflow-hidden bg-black/20">
                {/* Visual crop preview using object-fit cover and aspect ratio */}
                <img
                  src={imageUrl}
                  alt="Generated"
                  className={`w-full object-cover rounded-lg shadow-2xl ${selectedPlatform.aspectClass}`}
                />
                
                {/* Visual indicator of the cropped area */}
                <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded border border-white/10 text-[9px] font-bold text-white uppercase tracking-wider">
                  {selectedPlatform.name} Crop
                </div>
              </div>
              <p className="text-xs text-slate-400 text-center px-4">
                The image will be automatically cropped to <strong>{selectedPlatform.label}</strong> when downloaded.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ThumbnailPage;
