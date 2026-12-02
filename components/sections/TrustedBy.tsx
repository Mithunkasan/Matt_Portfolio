"use client";

import React from "react";
import { companyDetails } from "@/data/portfolioData";
import { FadeIn } from "../animations/FadeIn";
import { Icon } from "../common/Icon";

export function TrustedBy() {
  const tickerItems = [
    ...companyDetails.countriesServed,
    "Enterprise Cloud Systems",
    "High-Throughput SaaS",
    "Cross-Border Fintech",
    "Scalable E-Commerce",
    "ISO & OWASP Compliant",
    "Autonomous Operations",
    "24/7 Production SLAs",
  ];

  return (
    <section className="py-10 bg-[#fafcfd] border-y border-[#061e43]/10 overflow-hidden relative z-10 select-none">
      <div className="max-w-7xl mx-auto px-6 mb-5 text-center">
        <FadeIn direction="up">
          <p className="text-[11px] sm:text-xs font-sans uppercase tracking-[0.12em] font-semibold text-[#061e43]/60">
            Engineered For Cross-Border Operations & High-Growth Enterprises
          </p>
        </FadeIn>
      </div>

      {/* Hardware-Accelerated Infinite Marquee */}
      <div className="relative w-full overflow-hidden py-1">
        {/* Left & Right Smooth Fade Masks */}
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#fafcfd] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#fafcfd] to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee-smooth flex items-center gap-12 whitespace-nowrap">
          {/* First sequence */}
          {tickerItems.map((item, idx) => (
            <div
              key={`ticker-a-${idx}`}
              className="flex items-center gap-2.5 text-[#061e43]/70 hover:text-[#061e43] transition-colors duration-200 cursor-default"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#061e43]/30" />
              <span className="text-xs sm:text-[13px] font-semibold tracking-normal uppercase">
                {item}
              </span>
            </div>
          ))}

          {/* Seamless duplicate loop sequence for continuous 60fps marquee */}
          {tickerItems.map((item, idx) => (
            <div
              key={`ticker-b-${idx}`}
              className="flex items-center gap-2.5 text-[#061e43]/70 hover:text-[#061e43] transition-colors duration-200 cursor-default"
              aria-hidden="true"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#061e43]/30" />
              <span className="text-xs sm:text-[13px] font-semibold tracking-normal uppercase">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

