import React from "react";
import { AiToolsData } from "../../assets/assets";
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { ArrowUpRight } from "lucide-react";

const AiTools = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  return (
    <div id="ai-tools-section" className="relative px-4 sm:px-16 xl:px-28 my-28 z-10 scroll-mt-20">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-block text-xs font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-[#e8602e]/10 border border-[#e8602e]/30 text-[#ff8c5a] mb-4">
          Powerful AI Suite
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Next-Level <span className="sheryians-cyan-gradient">AI Tools</span>
        </h2>
        <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
          Everything you need to create, refine, and accelerate your content —
          powered by the latest in AI innovation.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
        {AiToolsData.map((tool, index) => (
          <div
            key={index}
            onClick={() => user && navigate(tool.path)}
            className="sheryians-card group p-7 rounded-2xl cursor-pointer relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <div
                  className="w-13 h-13 p-3 rounded-xl flex items-center justify-center shadow-lg"
                  style={{ background: `linear-gradient(135deg, ${tool.bg.from}, ${tool.bg.to})` }}
                >
                  <tool.Icon className="w-full h-full text-white" />
                </div>
                <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#e8602e] group-hover:border-[#e8602e] transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white transition" />
                </div>
              </div>

              <h3 className="mt-6 mb-2 text-lg font-bold text-white group-hover:text-[#ff8c5a] transition-colors">
                {tool.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {tool.description}
              </p>
            </div>

            <div className="mt-6 w-full h-[2px] bg-gradient-to-r from-transparent via-[#e8602e]/0 to-transparent group-hover:via-[#e8602e]/60 transition-all duration-500" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AiTools;
