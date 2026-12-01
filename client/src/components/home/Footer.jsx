import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";
import { Sparkles, ArrowRight, ShieldCheck, Cpu, Database } from "lucide-react";

const Footer = () => {
  const navigate = useNavigate();

  const coreTools = [
    { label: "Dashboard Overview", path: "/ai" },
    { label: "AI Article Writer", path: "/ai/write-article" },
    { label: "Blog Title Generator", path: "/ai/blog-titles" },
    { label: "AI Image Generation", path: "/ai/generate-images" },
    { label: "Background Removal", path: "/ai/remove-background" },
    { label: "Object Removal", path: "/ai/remove-object" },
    { label: "Resume Reviewer", path: "/ai/review-resume" },
    { label: "Community Showcase", path: "/ai/community" },
  ];

  const socialTools = [
    { label: "Code-to-Post Engine", path: "/ai/creator/code-to-post" },
    { label: "LinkedIn Post Writer", path: "/ai/linkedin/post" },
    { label: "LinkedIn Messages", path: "/ai/linkedin/connection" },
    { label: "X / Twitter Threads", path: "/ai/x/thread" },
    { label: "YouTube Video Scripts", path: "/ai/youtube/script" },
    { label: "YouTube Content Ideas", path: "/ai/youtube/ideas" },
    { label: "Instagram Reel Scripts", path: "/ai/instagram/reel" },
    { label: "Instagram Captions", path: "/ai/instagram/caption" },
    { label: "30-Day Content Calendar", path: "/ai/creator/calendar" },
    { label: "Content Repurposer", path: "/ai/creator/repurpose" },
  ];

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#07070a] text-slate-400 pt-16 pb-12 px-4 sm:px-12 lg:px-24">

      {/* Main Multi-Column Links */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Col 1: Brand & Story */}
        <div className="sm:col-span-2 lg:col-span-1">
          <img
            src={assets.logo}
            alt="KheloBuddy.AI"
            className="h-8 mb-4 cursor-pointer"
            onClick={() => navigate("/")}
          />
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
            KheloBuddy.AI is the premier AI-powered Content Studio built specifically for software engineers, developers, and tech creators. We make technical brand building fast, effortless, and impactful.
          </p>
          <div className="mt-6 flex items-center gap-2">
            <button
              onClick={() => navigate("/ai")}
              className="sheryians-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" /> Open Studio <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Col 2: Core AI Tools */}
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-white mb-4">
            Core AI Suite
          </p>
          <ul className="space-y-2.5 text-xs font-medium">
            {coreTools.map((tool) => (
              <li key={tool.path}>
                <Link
                  to={tool.path}
                  className="text-slate-400 hover:text-[#ff8c5a] transition-colors duration-200 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e8602e]/60" />
                  {tool.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Social & Creator Suite */}
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-white mb-4">
            Social & Creator Tools
          </p>
          <ul className="space-y-2.5 text-xs font-medium">
            {socialTools.map((tool) => (
              <li key={tool.path}>
                <Link
                  to={tool.path}
                  className="text-slate-400 hover:text-[#ff8c5a] transition-colors duration-200 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe]/60" />
                  {tool.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Platform Architecture & Security */}
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-white mb-4">
            Infrastructure & Tech
          </p>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            Powered by enterprise-grade infrastructure ensuring ultra-fast response streaming and strict data protection.
          </p>
          <div className="space-y-3 text-xs font-semibold">
            <div className="flex items-center gap-2 text-slate-300">
              <Cpu className="w-4 h-4 text-[#ff8c5a]" /> Mistral AI High-Speed Models
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Database className="w-4 h-4 text-[#00f2fe]" /> Neon Serverless PostgreSQL
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <ShieldCheck className="w-4 h-4 text-green-400" /> Clerk Auth & Billing Protection
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 mt-12 border-t border-white/10 text-xs font-medium text-slate-500">
        <p>© {new Date().getFullYear()} KheloBuddy.AI. All rights reserved.</p>
        <span className="text-slate-500">Powered by Mistral AI</span>
      </div>
    </footer>
  );
};

export default Footer;

