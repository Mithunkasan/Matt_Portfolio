"use client";

import React, { useState } from "react";
import { FadeIn } from "../animations/FadeIn";
import InteractiveMap, {
  OfficeLocation,
  officeLocationsList,
} from "../common/InteractiveMap";
import { OfficeLocationShowcase } from "./OfficeLocationShowcase";

export function GlobalPresence() {
  const [activeLocation, setActiveLocation] = useState<OfficeLocation>(
    officeLocationsList[0]
  );

  return (
    <section
      id="presence"
      className="py-20 sm:py-24 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10 overflow-hidden"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#061e43]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header Block */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-10 sm:mb-12">
          <FadeIn direction="up">
            <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight">
              Worldwide Reach, Local Engineering Presence
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="text-xs sm:text-sm text-[#061e43]/75 leading-relaxed font-normal max-w-2xl mx-auto">
              Delivering high-availability corporate systems, cloud infrastructure, and custom software architectures for partners scattered across 5 international territories.
            </p>
          </FadeIn>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Common Google Map with Clear Telemetry */}
          <div className="lg:col-span-7 bg-white/90 border border-[#061e43]/15 rounded-3xl p-2.5 sm:p-3 shadow-md backdrop-blur-md flex flex-col min-h-[340px] sm:min-h-[420px] lg:min-h-[500px]">
            <InteractiveMap
              selectedLocationId={activeLocation.id}
              onSelectLocation={setActiveLocation}
            />
          </div>

          {/* Right Column: Smooth Animated Location Showcase & Interactive Controls */}
          <div className="lg:col-span-5 bg-white/60 border border-[#061e43]/15 rounded-3xl p-4 sm:p-5 shadow-md backdrop-blur-md flex flex-col justify-between">
            <OfficeLocationShowcase
              activeLocation={activeLocation}
              onSelectLocation={setActiveLocation}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
