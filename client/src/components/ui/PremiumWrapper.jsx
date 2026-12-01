import React, { useState } from "react";
import { useUser, useAuth, PricingTable } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import { Lock, Sparkles, Gem, ArrowLeft } from "lucide-react";

/**
 * PremiumWrapper — gates a page behind a Clerk Billing Premium subscription.
 * Uses has({ plan: 'premium' }) from useAuth() which reads the live Stripe subscription.
 * Free users see a paywall with an inline PricingTable when they click "Upgrade".
 */
const PremiumWrapper = ({ children, title = "Premium Feature", description = "You need the Premium plan to access this tool." }) => {
  const { isLoaded, isSignedIn } = useUser();
  const { has } = useAuth();
  const navigate = useNavigate();
  const [showPricing, setShowPricing] = useState(false);

  if (!isLoaded) {
    return <div className="min-h-[50vh] flex items-center justify-center"><div className="animate-pulse w-8 h-8 rounded-full bg-slate-800"></div></div>;
  }

  if (!isSignedIn) return null;

  // Correct Clerk Billing check — reads the active Stripe subscription plan
  const isPremium = has && has({ plan: "premium" });

  if (!isPremium) {
    if (showPricing) {
      return (
        <div className="w-full max-w-6xl mx-auto py-8 px-2 sm:px-8">
          <button 
            onClick={() => setShowPricing(false)}
            className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Tool
          </button>
          <div className="bg-[#111116] border border-white/10 rounded-3xl p-2 sm:p-6 shadow-2xl relative z-10">
             <PricingTable />
          </div>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="w-20 h-20 bg-gradient-to-br from-[#e8602e]/20 to-[#ff8c5a]/20 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-[#e8602e]/10 border border-[#e8602e]/30">
          <Lock className="w-10 h-10 text-[#e8602e]" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 tracking-tight flex items-center gap-2">
          {title} <Gem className="w-6 h-6 text-[#00f2fe]" />
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mb-8 max-w-md mx-auto leading-relaxed">
          {description} Upgrade your plan to instantly unlock this and all other advanced Creator tools.
        </p>
        <button 
          onClick={() => setShowPricing(true)} 
          className="sheryians-btn-primary flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-base font-bold transition-all duration-300 hover:scale-105"
        >
          <Sparkles className="w-5 h-5" />
          <span>Upgrade to Premium</span>
        </button>
      </div>
    );
  }

  // If premium, render the tool normally!
  return <>{children}</>;
};

export default PremiumWrapper;
