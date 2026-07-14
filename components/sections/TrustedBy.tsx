"use client";

import React from "react";
import { companyDetails } from "@/data/portfolioData";
import { FadeIn } from "../animations/FadeIn";
import { Icon } from "../common/Icon";

export function TrustedBy() {
  const tickerItems = [
    ...companyDetails.countriesServed,
    "Enterprise Solutions",
    "SaaS Frameworks",
    "Cloud Scale Architecture",
    "Global Client Deliveries",
    ...companyDetails.countriesServed,
    "Quality First Engineering"
  ];

  return (
    <section className="py-12 bg-slate-50 dark:bg-slate-950 border-y border-slate-200/50 dark:border-slate-900 overflow-hidden relative z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 mb-6 text-center">
        <FadeIn direction="up">
          <p className="text-xs uppercase tracking-widest font-black text-slate-400 dark:text-slate-500">
            Trusted by Enterprises & Startups Across
          </p>
        </FadeIn>
      </div>

      {/* Infinite Horizontal Logo Ticker */}
      <div className="relative w-full flex items-center justify-center">
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-slate-50 to-transparent dark:from-slate-950 dark:to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-slate-50 to-transparent dark:from-slate-950 dark:to-transparent z-10 pointer-events-none" />

        <div className="flex w-[200%] md:w-[150%] overflow-hidden gap-10 py-2">
          {/* First loop of ticker */}
          <div className="flex shrink-0 items-center justify-around gap-12 min-w-full animate-[marquee_25s_linear_infinite] hover:[animation-play-state:paused]">
            {tickerItems.map((item, idx) => (
              <div
                key={`ticker-1-${idx}`}
                className="flex items-center gap-2 text-slate-450 dark:text-slate-500 font-bold hover:text-blue-600 dark:hover:text-cyan-400 transition-colors duration-300"
              >
                <Icon name="Globe" className="w-4 h-4 text-slate-350 dark:text-slate-700 shrink-0" />
                <span className="text-sm md:text-base font-extrabold tracking-tight">{item}</span>
              </div>
            ))}
          </div>
          {/* Second loop of ticker to create infinite flow */}
          <div className="flex shrink-0 items-center justify-around gap-12 min-w-full animate-[marquee_25s_linear_infinite] hover:[animation-play-state:paused]" aria-hidden="true">
            {tickerItems.map((item, idx) => (
              <div
                key={`ticker-2-${idx}`}
                className="flex items-center gap-2 text-slate-455 dark:text-slate-500 font-bold hover:text-blue-600 dark:hover:text-cyan-400 transition-colors duration-300"
              >
                <Icon name="Globe" className="w-4 h-4 text-slate-350 dark:text-slate-700 shrink-0" />
                <span className="text-sm md:text-base font-extrabold tracking-tight">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Styled ticker marquee rules in CSS */}
      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
      `}</style>
    </section>
  );
}
