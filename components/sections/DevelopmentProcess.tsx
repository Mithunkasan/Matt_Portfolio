"use client";

import React, { useRef } from "react";
import { processStages } from "@/data/portfolioData";
import { FadeIn, Stagger } from "../animations/FadeIn";
import { GlassCard } from "../cards/GlassCard";
import { Icon } from "../common/Icon";
import { motion, useScroll, useTransform } from "framer-motion";

interface TimelineNodeProps {
  step: number;
  idx: number;
  total: number;
  scrollYProgress: any;
}

function TimelineNode({ step, idx, total, scrollYProgress }: TimelineNodeProps) {
  // Calculate vertical center points for each node along the progress range [0, 1]
  const threshold = idx / (total - 1);
  
  // Create a tight interpolation range around the threshold for gradual fill
  const startFill = Math.max(0, threshold - 0.04);
  const endFill = Math.min(1, threshold + 0.04);

  // Map progress to color animations
  const bg = useTransform(
    scrollYProgress,
    [0, startFill, endFill, 1],
    ["#090e1a", "#090e1a", "#ffffff", "#ffffff"]
  );

  const color = useTransform(
    scrollYProgress,
    [0, startFill, endFill, 1],
    ["#94a3b8", "#94a3b8", "#030712", "#030712"]
  );

  const borderColor = useTransform(
    scrollYProgress,
    [0, startFill, endFill, 1],
    ["#334155", "#334155", "#ffffff", "#ffffff"]
  );

  // Gentle scale pop when active
  const scale = useTransform(
    scrollYProgress,
    [0, startFill, endFill, 1],
    [1, 1, 1.15, 1.15]
  );

  // Glowing white drop shadow when active
  const boxShadow = useTransform(
    scrollYProgress,
    [0, startFill, endFill, 1],
    [
      "0 0 0 rgba(255, 255, 255, 0)",
      "0 0 0 rgba(255, 255, 255, 0)",
      "0 0 15px rgba(255, 255, 255, 0.4)",
      "0 0 15px rgba(255, 255, 255, 0.4)"
    ]
  );

  return (
    <motion.div
      style={{ 
        backgroundColor: bg, 
        color, 
        borderColor, 
        scale, 
        boxShadow 
      }}
      className="relative z-10 items-center justify-center w-8 h-8 rounded-full border hidden md:flex font-mono text-[10px] font-bold"
    >
      {step}
    </motion.div>
  );
}

export function DevelopmentProcess() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track the scroll relative to the viewport center to align with reading position
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Map stage steps to Lucide icons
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
      className="py-24 bg-slate-950 border-b border-slate-900 transition-colors duration-300 relative z-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="text-center space-y-4 mb-20">
          <FadeIn direction="up">
            <span className="text-xs uppercase tracking-widest font-black text-cyan-400">
              Work Process
            </span>
          </FadeIn>
          <FadeIn direction="up" delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Development Lifecycle Roadmap
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="text-sm text-slate-400 max-w-xl mx-auto">
              Our structured 7-stage agile pipeline drives projects securely from whiteboard wireframes to live production deployments.
            </p>
          </FadeIn>
        </div>

        {/* Timeline Layout */}
        <div ref={containerRef} className="relative max-w-4xl mx-auto">
          
          {/* Central Vertical Connector Line - Background (grey) */}
          <div className="absolute left-[50%] top-0 bottom-0 w-[2px] bg-slate-800 -translate-x-[50%] hidden md:block z-0" />

          {/* Central Vertical Connector Line - Animated Progress (white) */}
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute left-[50%] top-0 bottom-0 w-[2px] bg-white -translate-x-[50%] origin-top hidden md:block z-0"
          />

          <Stagger className="space-y-12">
            {processStages.map((stage, idx) => {
              const isEven = idx % 2 === 0;
              const stepIcon = stageIcons[stage.step] || "CheckCircle";

              return (
                <div
                  key={stage.step}
                  className={`flex flex-col md:flex-row items-center gap-8 ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Card Block */}
                  <div className="w-full md:w-[45%]">
                    <FadeIn direction={isEven ? "left" : "right"}>
                      <GlassCard
                        glow
                        glowColor="cyan"
                        className="p-6 bg-slate-900/20 border-slate-800/50"
                      >
                        <div className="flex gap-4">
                          {/* Circle Icon Badge */}
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20 border border-blue-500/20 dark:border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                            <Icon name={stepIcon} className="w-5 h-5" />
                          </div>

                          <div>
                            <span className="block text-[10px] font-bold text-cyan-400 uppercase tracking-widest mb-1 font-mono">
                              Stage 0{stage.step}
                            </span>
                            <h3 className="text-base font-bold text-slate-100">
                              {stage.title}
                            </h3>
                            <p className="mt-2 text-xs leading-relaxed text-slate-400">
                              {stage.description}
                            </p>
                          </div>
                        </div>
                      </GlassCard>
                    </FadeIn>
                  </div>

                  {/* Center Node Indicator (Dynamic Glowing / Filling circle) */}
                  <TimelineNode
                    step={stage.step}
                    idx={idx}
                    total={processStages.length}
                    scrollYProgress={scrollYProgress}
                  />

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
