import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Code2, Sparkles, Terminal, Cpu, Share2, FileCode, CheckCircle2, Zap, Layers } from "lucide-react";

const Hero = () => {
  const navigate = useNavigate();

  const heroFeatures = [
    {
      icon: Code2,
      title: "Code-to-Post Engine",
      desc: "Transform raw snippets into high-converting LinkedIn posts and X threads effortlessly.",
    },
    {
      icon: Share2,
      title: "Multi-Platform Suite",
      desc: "Native formatting for YouTube scripts, short-form video outlines, and technical newsletters.",
    },
    {
      icon: FileCode,
      title: "Dev Brand & Resume",
      desc: "AI-driven resume review and optimized developer bios tailored for tech careers.",
    },
    {
      icon: Cpu,
      title: "Real-Time AI Streaming",
      desc: "Ultra-fast response generation powered by high-performance Mistral AI models.",
    },
  ];

  return (
    <div className="relative flex flex-col w-full justify-center items-center min-h-screen px-4 sm:px-8 md:px-16 xl:px-28 pt-24 sm:pt-32 pb-16 sm:pb-24 overflow-hidden bg-[#050507]">
      {/* Sheryians Ambient Warm Orange Glow behind Headline */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[650px] h-[250px] sm:h-[420px] bg-[#e8602e]/15 blur-[100px] sm:blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-2/3 right-10 w-[200px] sm:w-[350px] h-[200px] sm:h-[350px] bg-[#00f2fe]/05 blur-[100px] rounded-full pointer-events-none z-0" />

      {/* Decorative Sheryians subtle vector line box overlays */}
      <div className="absolute inset-0 pointer-events-none opacity-10 flex items-center justify-center">
        <div className="w-[95%] sm:w-[85%] h-[85%] border border-white/20 rounded-3xl" />
      </div>

      {/* Hero Header Area */}
      <div className="relative text-center max-w-5xl mx-auto z-10 w-full flex flex-col items-center">
        {/* Sheryians Tracked Tagline Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#e8602e]/10 border border-[#e8602e]/30 text-[#ff8c5a] text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] mb-6 shadow-sm shadow-[#e8602e]/10">
          <Zap className="w-3.5 h-3.5" /> CODE. CREATE. DOMINATE.
        </div>

        {/* Sheryians Headline with Outlined Pill */}
        <h1 className="text-3xl xs:text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.12] text-white max-w-4xl">
          The Ultimate Content Studio For <br className="hidden sm:block" />
          <span className="inline-block border border-[#e8602e]/80 bg-[#e8602e]/15 px-3.5 sm:px-6 py-1 rounded-xl sm:rounded-2xl text-white font-extrabold mx-1 my-1 shadow-xl shadow-[#e8602e]/10">
            Developers
          </span>{" "}
          & Techies
        </h1>

        {/* Subtitle */}
        <p className="mt-5 sm:mt-6 text-slate-300 text-xs sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-normal px-2">
          Turn raw code snippets, GitHub repositories, and tech notes into structured LinkedIn posts, X threads, YouTube scripts, and resume reviews instantly.
        </p>

        {/* Sheryians Social Proof Metric */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 mt-6 mb-8">
          <div className="flex -space-x-2.5 overflow-hidden">
            <img className="inline-block h-7 w-7 sm:h-8 sm:w-8 rounded-full ring-2 ring-[#050507] object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="Dev 1" />
            <img className="inline-block h-7 w-7 sm:h-8 sm:w-8 rounded-full ring-2 ring-[#050507] object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="Dev 2" />
            <img className="inline-block h-7 w-7 sm:h-8 sm:w-8 rounded-full ring-2 ring-[#050507] object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" alt="Dev 3" />
            <img className="inline-block h-7 w-7 sm:h-8 sm:w-8 rounded-full ring-2 ring-[#050507] object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80" alt="Dev 4" />
          </div>
          <span className="text-[11px] sm:text-sm text-slate-300 font-medium">
            <strong className="text-[#e8602e] font-bold">10,000+</strong> Tech Creators accelerating their growth
          </span>
        </div>

        {/* Sheryians Solid Primary CTA Button */}
        <button
          onClick={() => navigate("/ai")}
          className="sheryians-btn-primary flex items-center justify-center gap-2 px-6 sm:px-10 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-xs sm:text-base font-bold cursor-pointer transition-all duration-300 hover:scale-105"
        >
          <span>Start Creating Free</span> <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>

      {/* Sheryians Code/Studio Terminal Window Box (No Emojis) */}
      <div className="relative mt-10 sm:mt-16 w-full max-w-4xl z-10 rounded-2xl sm:rounded-3xl border border-white/10 bg-[#0e0e13]/90 backdrop-blur-xl p-3 sm:p-6 shadow-2xl shadow-[#e8602e]/5 overflow-hidden">
        {/* Window Header */}
        <div className="flex items-center justify-between pb-2.5 sm:pb-4 border-b border-white/10 mb-3 sm:mb-4 gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-slate-700" />
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-slate-700" />
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-slate-700" />
            <span className="ml-1 sm:ml-2 text-[11px] sm:text-xs font-mono text-slate-400 flex items-center gap-1">
              <Terminal className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#e8602e]" />
              <span className="hidden xs:inline">khelobuddy-ai // studio</span>
              <span className="xs:hidden">studio</span>
            </span>
          </div>
          <span className="text-[10px] sm:text-xs font-semibold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-[#e8602e]/20 text-[#ff8c5a] border border-[#e8602e]/30 flex items-center gap-1 whitespace-nowrap shrink-0">
            <Sparkles className="w-3 h-3 shrink-0" />
            <span className="hidden xs:inline">Live Generation Demo</span>
            <span className="xs:hidden">Live Demo</span>
          </span>
        </div>

        {/* Code to Post Split Preview (NO EMOJIS) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 text-left font-sans">
          {/* Input Code snippet */}
          <div className="bg-[#050507] p-3 sm:p-4 rounded-xl border border-white/10 text-[11px] sm:text-xs font-mono text-slate-300 overflow-x-auto">
            <div className="text-slate-500 text-[9px] sm:text-[10px] font-sans uppercase font-bold tracking-wider mb-2">// INPUT: Code Snippet</div>
            <p className="text-purple-400">const<span className="text-white"> useDebounce = (val, delay) =&gt; &#123;</span></p>
            <p className="pl-3 sm:pl-4 text-blue-400">const<span className="text-white"> [v, setV] = useState(val);</span></p>
            <p className="pl-3 sm:pl-4 text-yellow-400">useEffect<span className="text-white">(() =&gt; &#123;</span></p>
            <p className="pl-6 sm:pl-8 text-slate-400">const h = setTimeout(() =&gt; setV(val), delay);</p>
            <p className="pl-6 sm:pl-8 text-slate-400">return () =&gt; clearTimeout(h);</p>
            <p className="pl-3 sm:pl-4 text-white">&#125;, [val, delay]);</p>
            <p className="text-white">&#125;;</p>
          </div>

          {/* Generated Social Post Output (NO EMOJIS) */}
          <div className="bg-[#12121a] p-3 sm:p-4 rounded-xl border border-[#e8602e]/30 text-[11px] sm:text-xs text-slate-200 flex flex-col justify-between">
            <div>
              <div className="text-[#ff8c5a] text-[9px] sm:text-[10px] uppercase font-bold tracking-wider mb-2 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-green-400 shrink-0" /> OUTPUT: Technical Post
              </div>
              <p className="font-semibold text-white mb-1.5 leading-snug">Optimize React performance by avoiding redundant re-renders.</p>
              <p className="text-slate-300 text-[10px] sm:text-[11px] leading-relaxed">
                Here is a clean custom hook <code className="text-[#ff8c5a] bg-white/5 px-1 rounded">useDebounce</code> that delays state updates until typing pauses, cutting unnecessary API requests...
              </p>
            </div>
            <div className="mt-3 text-[9px] sm:text-[10px] text-slate-500 flex justify-between items-center border-t border-white/5 pt-2">
              <span>Format: Code Breakdown</span>
              <span className="text-[#e8602e] font-semibold">Generated in 1.2s</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sheryians Style Feature Cards Section */}
      <div className="relative z-10 mt-16 sm:mt-24 max-w-6xl w-full">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-extrabold uppercase tracking-widest mb-3">
            <Layers className="w-3.5 h-3.5 text-[#e8602e]" /> Built For Developers
          </div>
          <h2 className="text-xl sm:text-3xl font-extrabold text-white">
            Engineered For Tech Content & Personal Branding
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-2 max-w-xl mx-auto">
            Everything structured to showcase your engineering expertise without the writer's block.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {heroFeatures.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#0b0b10] border border-white/10 hover:border-[#e8602e]/60 p-5 rounded-2xl text-left transition-all duration-300 hover:-translate-y-1 group shadow-lg"
            >
              <div className="w-10 h-10 rounded-xl bg-[#e8602e]/10 border border-[#e8602e]/20 flex items-center justify-center text-[#ff8c5a] mb-4 group-hover:scale-110 transition-transform">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white mb-1 group-hover:text-[#ff8c5a] transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;


