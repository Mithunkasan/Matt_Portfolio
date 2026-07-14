"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { officesData } from "@/data/portfolioData";
import { OfficeCard } from "../cards/OfficeCard";
import { FadeIn } from "../animations/FadeIn";

// Dynamically import Leaflet Map component with SSR disabled to prevent Node window reference crashes
const InteractiveMap = dynamic(() => import("../common/InteractiveMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[350px] sm:min-h-[450px] rounded-2xl bg-slate-900/30 border border-slate-800/80 animate-pulse flex items-center justify-center text-slate-400 text-xs">
      Loading interactive global map...
    </div>
  )
});

export function GlobalPresence() {
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);

  return (
    <section
      id="presence"
      className="py-24 bg-slate-950 border-b border-slate-900 transition-colors duration-300 relative z-10 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="text-center space-y-4 mb-16">
          <FadeIn direction="up">
            <span className="text-xs uppercase tracking-widest font-black text-cyan-400">
              Global Presence
            </span>
          </FadeIn>
          <FadeIn direction="up" delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Our Networks & Global Footprint
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="text-sm text-slate-400 max-w-xl mx-auto">
              Delivering high-availability corporate systems and custom websites for clients and offices scattered worldwide.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Real-World Map */}
          <div className="lg:col-span-7 relative bg-slate-900/20 border border-slate-800/40 rounded-2xl p-2 shadow-xl backdrop-blur-sm min-h-[380px] sm:min-h-[480px] overflow-hidden flex items-stretch">
            <InteractiveMap onHoverLocation={setHoveredLocation} hoveredLocation={hoveredLocation} />
          </div>

          {/* Right Column: Dynamic Office Listing */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Physical & Campus Offices
            </h3>
            <div className="space-y-4 max-h-[480px] overflow-y-auto pr-2 custom-scrollbar">
              {officesData.map((office, idx) => {
                const officeKey = office.title.split(" ")[0]; // India, UAE, Libya, Finland, United
                const isHovered = hoveredLocation === officeKey || 
                  (hoveredLocation === "United Kingdom" && officeKey === "United");

                return (
                  <div
                    key={office.title}
                    className={`transition-all duration-350 ${
                      isHovered ? "scale-[1.02] shadow-2xl border-cyan-500/20" : ""
                    }`}
                  >
                    <OfficeCard office={office} index={idx} />
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
