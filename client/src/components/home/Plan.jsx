import React from 'react';
import { PricingTable } from '@clerk/clerk-react';

const Plan = () => {
  return (
    <div id="pricing-section" className="w-full max-w-6xl mx-auto my-12 sm:my-32 px-2 sm:px-8 relative z-10 scroll-mt-20">
      <div className="text-center mb-8 sm:mb-12">
        <span className="inline-block text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded-md bg-[#00f2fe]/10 border border-[#00f2fe]/30 text-[#00f2fe] mb-4">
          Flexible Pricing
        </span>
        <h2 className="text-2xl sm:text-5xl font-extrabold tracking-tight">
          Select the <span className="sheryians-cyan-gradient">Perfect Fit</span>
        </h2>
        <p className="mt-3 sm:mt-4 text-slate-400 text-xs sm:text-base max-w-lg mx-auto leading-relaxed px-2">
          Begin your AI journey for free and upgrade as your vision expands.
          Discover a plan that matches your creative goals.
        </p>
      </div>
      <div className="mt-6 sm:mt-8 rounded-2xl sm:rounded-3xl bg-[#111116] border border-white/10 shadow-2xl relative z-10">
        <div className="w-full min-w-0 p-1 sm:p-6">
          <PricingTable />
        </div>
      </div>
    </div>
  );
};

export default Plan;