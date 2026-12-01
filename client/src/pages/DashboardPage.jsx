import React, { useEffect, useState } from "react";
import { Gem, Sparkles, FolderOpen } from "lucide-react";
import { Protect, useAuth, useUser } from "@clerk/clerk-react";
import CreationItem from "../components/ui/CreationItem";
import axios from "axios";
import toast from "react-hot-toast";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const Dashboard = () => {
  const [creations, setCreations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { getToken } = useAuth();
  const { user } = useUser();

  const getDashboardData = async () => {
    try {
      const { data } = await axios.get("/api/user/get-user-creations", {
        headers: { Authorization: `Bearer ${await getToken()}` },
      });
      if (data.success) {
        setCreations(data.creations);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (user) getDashboardData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  return (
    <div className="h-full overflow-y-auto p-4 sm:p-6 lg:p-8">
      {/* Stat Cards */}
      <div className="flex flex-wrap gap-4 mb-8">
        {/* Total Creations */}
        <div className="sheryians-card flex justify-between items-center flex-1 min-w-[140px] sm:max-w-xs p-5 sm:p-6 rounded-2xl">
          <div>
            <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">Total Creations</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">{creations.length}</h2>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#3588F2] to-[#0BB0D7] flex justify-center items-center shadow-lg shadow-[#3588F2]/20 shrink-0">
            <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
        </div>

        {/* Active Plan */}
        <div className="sheryians-card flex justify-between items-center flex-1 min-w-[140px] sm:max-w-xs p-5 sm:p-6 rounded-2xl">
          <div>
            <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">Active Plan</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              <Protect plan="premium" fallback="Free Tier">
                Premium
              </Protect>
            </h2>
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#e8602e] to-[#ff8c5a] flex justify-center items-center shadow-lg shadow-[#e8602e]/20 shrink-0">
            <Gem className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
        </div>
      </div>

      {/* Creations Header */}
      <div className="flex items-center gap-3 mb-5">
        <FolderOpen className="w-5 h-5 text-[#e8602e] shrink-0" />
        <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">Recent Creations</h2>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-40">
          <div className="w-10 h-10 rounded-full border-2 border-[#e8602e] border-t-transparent animate-spin" />
        </div>
      ) : creations.length === 0 ? (
        <div className="sheryians-card p-10 text-center rounded-2xl">
          <Sparkles className="w-9 h-9 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 text-sm font-medium">No creations generated yet. Try an AI tool from the sidebar!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {creations.map((item) => (
            <CreationItem key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
