import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { Heart, Images, Sparkles } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/clerk-react";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const Community = () => {
  const [creations, setCreations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useUser();
  const { getToken } = useAuth();

  const fetchCreations = async () => {
    try {
      const { data } = await axios.get("/api/user/get-published-creations", {
        headers: { Authorization: `Bearer ${await getToken()}` },
      });
      if (data.success) {
        setCreations(data.creations);
      } else {
        toast.error(data.message);
      }
    } catch (e) {
      // silent
    }
    setLoading(false);
  };

  const imageLikeToggle = async (id) => {
    try {
      const { data } = await axios.post(
        "/api/user/toggle-like-creation",
        { id },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );
      if (data.success) {
        toast.success(data.message);
        await fetchCreations();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (user) fetchCreations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="w-10 h-10 rounded-full border-2 border-[#e8602e] border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex-1 h-full flex flex-col gap-6 p-6 sm:p-8 overflow-hidden">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#e8602e]/10 border border-[#e8602e]/30 flex items-center justify-center">
          <Images className="w-5 h-5 text-[#e8602e]" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-white tracking-tight">Community Showcase</h1>
          <p className="text-xs text-slate-400">Discover public AI generated visuals from creators</p>
        </div>
      </div>

      {creations.length === 0 ? (
        <div className="sheryians-card p-12 text-center rounded-2xl flex-1 flex flex-col justify-center items-center">
          <Sparkles className="w-12 h-12 text-slate-600 mb-3" />
          <p className="text-slate-400 font-semibold text-base">No public creations shared yet.</p>
          <p className="text-slate-500 text-xs mt-1">Generate an image and select "Publish this image" to feature it here!</p>
        </div>
      ) : (
        <div className="sheryians-card flex-1 rounded-2xl overflow-y-scroll p-4 sm:p-6">
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {creations.map((creation, index) => (
              <div
                key={index}
                className="relative group break-inside-avoid rounded-xl overflow-hidden border border-white/10 bg-[#08080a]"
              >
                <img
                  src={creation.content}
                  alt={creation.prompt}
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
                  style={{ background: "linear-gradient(to top, rgba(8, 8, 10, 0.95) 0%, rgba(8, 8, 10, 0.4) 60%, transparent 100%)" }}
                >
                  <p className="text-xs text-slate-200 font-medium line-clamp-3 mb-3">{creation.prompt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">AI Visual</span>
                    <button
                      onClick={() => imageLikeToggle(creation.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 hover:bg-white/20 transition cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 transition-transform active:scale-125 ${
                          creation.likes.includes(user.id)
                            ? "fill-red-500 text-red-500"
                            : "text-white"
                        }`}
                      />
                      <span className="text-xs font-bold text-white">{creation.likes.length}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Community;
