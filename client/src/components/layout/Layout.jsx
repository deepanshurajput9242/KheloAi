import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";
import { Menu, X, Home } from "lucide-react";
import { useState } from "react";
import Sidebar from "./Sidebar";
import { SignIn, useUser } from "@clerk/clerk-react";

const Layout = () => {
  const navigate = useNavigate();
  const [sidebar, setSidebar] = useState(false);
  const { user } = useUser();

  return user ? (
    <div className="flex flex-col items-start justify-start h-screen bg-[#08080a]">
      {/* Top Navbar */}
      <nav className="w-full px-4 sm:px-6 h-14 flex items-center justify-between border-b border-white/10 bg-[#0c0c10] z-30 shrink-0">
        {/* Logo — clicking goes home */}
        <img
          className="cursor-pointer h-7"
          src={assets.logo}
          alt="KheloBuddy.AI"
          onClick={() => navigate("/")}
          title="Go to Home"
        />

        {/* Right side: Back to Home + Mobile hamburger */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border border-white/10 bg-white/5 text-slate-300 hover:bg-[#e8602e]/10 hover:border-[#e8602e]/40 hover:text-[#ff8c5a] transition-all duration-200 cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
            <span className="hidden xs:inline sm:inline">Back to Home</span>
          </button>

          {/* Mobile hamburger only */}
          <button
            className="sm:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/5 transition"
            aria-label="Toggle menu"
            onClick={() => setSidebar((s) => !s)}
          >
            {sidebar ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Main Container */}
      <div className="flex-1 w-full flex h-[calc(100vh-56px)] overflow-hidden">
        {/* Backdrop for mobile sidebar */}
        {sidebar && (
          <div
            className="fixed inset-0 top-14 bg-black/60 z-30 sm:hidden"
            onClick={() => setSidebar(false)}
          />
        )}

        <Sidebar sidebar={sidebar} setSidebar={setSidebar} />

        <div className="flex-1 bg-[#08080a] overflow-hidden relative">
          <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#e8602e_1px,transparent_1px)] [background-size:32px_32px]" />
          <div className="relative h-full overflow-y-auto custom-scrollbar z-10">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  ) : (
    <div className="flex items-center justify-center h-screen sheryians-grid-bg">
      <div className="sheryians-glow-top" />
      <SignIn />
    </div>
  );
};

export default Layout;
