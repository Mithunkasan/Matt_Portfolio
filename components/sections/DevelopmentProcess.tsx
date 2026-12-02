"use client";

import React, { useRef } from "react";
import { processStages } from "@/data/portfolioData";
import { FadeIn, Stagger } from "../animations/FadeIn";
import { StackRevealCard } from "../animations/CardAnimations";
import { GlassCard } from "../cards/GlassCard";
import { Icon } from "../common/Icon";
import { motion, useScroll } from "framer-motion";

export function DevelopmentProcess() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const stageIcons: Record<number, string> = {
    1: "Briefcase", // Requirement Analysis
    2: "Globe",     // Strategic Planning
    3: "Palette",   // UI & UX Design
    4: "Terminal",  // Agile Development
    5: "Shield",    // Rigorous Testing
    6: "Cloud",     // Deployment & Launch
    7: "Settings"   // Support & Scaling
  };

  return (
    <section
      id="process"
      className="py-24 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Block */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-12">
          <FadeIn direction="up">
            <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight">
              Structured Roadmap from Concept to Production
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="text-xs sm:text-sm text-[#061e43]/75 leading-relaxed font-normal max-w-2xl mx-auto">
              Our 7-stage engineering pipeline balances architectural rigor, rapid sprint cadences, automated test suites, and transparent deployment reporting.
            </p>
          </FadeIn>
        </div>

        {/* Timeline Layout */}
        <div ref={containerRef} className="relative max-w-4xl mx-auto">
          {/* Central Vertical Connector Line */}
          <div className="absolute left-[50%] top-0 bottom-0 w-[2px] bg-[#061e43]/10 -translate-x-[50%] hidden md:block z-0" />
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute left-[50%] top-0 bottom-0 w-[2px] bg-[#061e43] -translate-x-[50%] origin-top hidden md:block z-0 will-change-transform"
          />

          <Stagger className="space-y-10">
            {processStages.map((stage, idx) => {
              const isEven = idx % 2 === 0;
              const stepIcon = stageIcons[stage.step] || "CheckCircle";

              return (
                <div
                  key={stage.step}
                  className={`flex flex-col md:flex-row items-center gap-6 md:gap-8 ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Card Block */}
                  <div className="w-full md:w-[45%]">
                    <StackRevealCard index={idx}>
                      <GlassCard
                        glow
                        glowColor="default"
                        hoverEffect="lift"
                        className="p-5 sm:p-6 bg-white/90 border-[#061e43]/15 shadow-xs hover:shadow-md"
                      >
                        <div className="flex gap-4 items-start">
                          <div className="w-11 h-11 rounded-xl bg-[#061e43]/5 border border-[#061e43]/10 flex items-center justify-center text-[#061e43] shrink-0">
                            <Icon name={stepIcon} className="w-5 h-5" />
                          </div>

                          <div className="space-y-1">
                            <h3 className="text-base font-bold text-[#061e43]">
                              {stage.title}
                            </h3>
                            <p className="text-xs leading-relaxed text-[#061e43]/75 font-medium">
                              {stage.description}
                            </p>
                          </div>
                        </div>
                      </GlassCard>
                    </StackRevealCard>
                  </div>

                  {/* Center Node Indicator */}
                  <div className="relative z-10 items-center justify-center w-8 h-8 rounded-full border border-[#061e43]/20 bg-white text-[#061e43] hidden md:flex font-sans text-[10px] font-bold shadow-xs">
                    0{stage.step}
                  </div>

                  {/* Spacer Column */}
                  <div className="w-full md:w-[45%] hidden md:block" />
                </div>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

