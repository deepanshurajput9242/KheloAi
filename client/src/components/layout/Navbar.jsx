import React from "react";
import { assets } from "../../assets/assets";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowRight, LayoutDashboard } from "lucide-react";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useUser();
  const { openSignIn } = useClerk();

  const handleNavClick = (id) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        if (id === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      if (id === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div
      className="fixed z-50 w-full flex justify-between items-center py-3.5 px-4 sm:px-10 lg:px-20 border-b border-white/10"
      style={{
        background: "rgba(5, 5, 7, 0.85)",
        backdropFilter: "blur(20px)",
      }}
    >
      {/* Left Logo */}
      <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={() => handleNavClick("top")}>
        <img className="h-7 sm:h-8 w-auto object-contain" src={assets.logo} alt="KheloBuddy.AI" />
      </div>

      {/* Center Floating Glass Menu (Sheryians style) */}
      <div className="hidden md:flex items-center gap-6 px-6 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-semibold text-slate-300">
        <button onClick={() => handleNavClick("top")} className="hover:text-[#ff8c5a] transition cursor-pointer">Home</button>
        <button onClick={() => handleNavClick("ai-tools-section")} className="hover:text-[#ff8c5a] transition cursor-pointer">AI Tools</button>
        <button onClick={() => handleNavClick("community-section")} className="hover:text-[#ff8c5a] transition cursor-pointer">Community</button>
        <button onClick={() => handleNavClick("pricing-section")} className="hover:text-[#ff8c5a] transition cursor-pointer">Pricing</button>
      </div>

      {/* Right Action Button */}
      <div className="flex items-center gap-3 shrink-0">
        {user ? (
          <div className="flex items-center gap-3">
            {/* Mobile: icon-only pill. Desktop: full pill with label */}
            <button
              onClick={() => navigate("/ai")}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full text-xs font-semibold text-white border border-[#e8602e]/50 bg-[#e8602e]/10 hover:bg-[#e8602e]/20 transition"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#e8602e] shrink-0" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
            <UserButton />
          </div>
        ) : (
          <button
            onClick={openSignIn}
            className="sheryians-btn-primary flex items-center gap-1.5 rounded-full text-xs sm:text-sm cursor-pointer px-4 sm:px-6 py-2 sm:py-2.5 transition-all duration-200"
          >
            <span>Get Started</span> <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
