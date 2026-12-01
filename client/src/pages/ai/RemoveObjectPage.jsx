import { Scissors, Sparkles, Upload } from "lucide-react";
import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/clerk-react";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const RemoveObject = () => {
  const [input, setInput] = useState("");
  const [object, setObject] = useState("");
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");
  const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      if (object.split(" ").length > 1) {
        toast.error("Please enter only a single object name.");
      }
      const formData = new FormData();
      formData.append("image", input);
      formData.append("object", object);
      const { data } = await axios.post(
        "/api/ai/remove-image-object",
        formData,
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
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">Object Removal</h1>
            <p className="text-xs text-slate-400">Magic erase unwanted objects from photos</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Upload Image</label>
          <div className="relative border border-dashed border-white/20 rounded-xl p-4 text-center bg-white/5 hover:bg-white/10 transition cursor-pointer">
            <Upload className="w-6 h-6 text-slate-400 mx-auto mb-2" />
            <input
              onChange={(e) => setInput(e.target.files[0])}
              accept="image/*"
              type="file"
              className="absolute inset-0 opacity-0 cursor-pointer"
              required
            />
            <p className="text-xs text-slate-300 font-semibold">{input ? input.name : "Click or drag image file here"}</p>
            <p className="text-[10px] text-slate-500 mt-1">Supports PNG, JPG, WEBP</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Object to Remove</label>
          <input
            onChange={(e) => setObject(e.target.value)}
            value={object}
            type="text"
            className="sheryians-input w-full p-3 text-sm rounded-xl"
            placeholder="e.g. watch, spoon, phone (single object name only)"
            required
          />
        </div>

        <button
          disabled={loading}
          className="sheryians-btn-primary w-full flex justify-center items-center gap-2 p-3.5 rounded-xl text-sm font-bold cursor-pointer transition-all disabled:opacity-60"
        >
          {loading ? (
            <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
          ) : (
            <Scissors className="w-4 h-4" />
          )}
          Remove Object
        </button>
      </form>

      <div className="sheryians-card w-full p-4 sm:p-6 rounded-2xl flex flex-col min-h-[420px]">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <Scissors className="w-5 h-5 text-cyan-400" />
          <h1 className="text-lg font-bold text-white tracking-tight">Processed Result</h1>
        </div>

        {!content ? (
          <div className="flex-1 flex justify-center items-center">
            <div className="text-center text-slate-500 p-6 space-y-3">
              <Scissors className="w-10 h-10 opacity-30 mx-auto" />
              <p className="text-sm font-medium">Upload an image, describe an object, and click "Remove Object"</p>
            </div>
          </div>
        ) : (
          <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
            <img src={content} alt="Processed result" className="w-full object-cover" />
          </div>
        )}
      </div>
    </div>
  );
};

export default RemoveObject;
