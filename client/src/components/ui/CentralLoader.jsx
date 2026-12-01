import React, { useState, useEffect } from "react";
import { assets } from "../../assets/assets";

/**
 * GitHub-Style Progress Bar & Borderless Central Loader
 * Features a top-of-screen animated loader bar (0% -> 85% -> 100%)
 * and a floating logo spinner ring (no card background).
 */
const CentralLoader = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate GitHub's smooth progress step (0% -> 35% -> 75% -> 95%)
    const timer1 = setTimeout(() => setProgress(35), 100);
    const timer2 = setTimeout(() => setProgress(75), 350);
    const timer3 = setTimeout(() => setProgress(95), 600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#060608]/90 backdrop-blur-md transition-opacity duration-300">
      {/* ─── GitHub-Style Top Progress Bar ────────────────── */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-white/10 z-[60] overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#e8602e] via-orange-400 to-[#e8602e] transition-all duration-300 ease-out shadow-[0_0_12px_#e8602e]"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* ─── Floating Ring & Logo (No Card Background) ──────── */}
      <div className="flex flex-col items-center justify-center text-center space-y-4 relative z-10">
        {/* Soft Ambient Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-[#e8602e]/25 blur-3xl rounded-full pointer-events-none" />

        {/* Pixel-Perfect Centered Logo & Spinner Ring */}
        <div className="relative w-24 h-24 flex items-center justify-center mx-auto">
          {/* Subtle Outer Spinner Ring */}
          <div className="absolute inset-0 rounded-full border-2 border-white/10 border-t-[#e8602e] border-r-purple-500 animate-spin" />

          {/* Logo Centered inside Ring */}
          <div className="relative z-10 flex items-center justify-center w-full h-full p-4">
            <img src={assets.logo} alt="KheloBuddy.AI" className="max-h-full max-w-full object-contain animate-pulse" />
          </div>
        </div>

        {/* Status Text */}
        <div className="space-y-1 relative z-10">
          <p className="text-xs font-bold text-white tracking-wider uppercase">
            Loading Studio
          </p>
          <p className="text-[11px] font-semibold text-slate-400 font-mono">
            {progress}%
          </p>
        </div>
      </div>
    </div>
  );
};

export default CentralLoader;
