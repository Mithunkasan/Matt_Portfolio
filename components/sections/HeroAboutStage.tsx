"use client";

import React, { useRef } from "react";
import { useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Hero } from "./Hero";
import { About } from "./About";

interface HeroAboutStageProps {
  children?: React.ReactNode;
}

export function HeroAboutStage({ children }: HeroAboutStageProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Measures scroll across the Hero -> About transition + About hold (120vh)
  // Using vh instead of dvh prevents layout jumps when mobile browser bars toggle
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end start"],
  });

  // Critically-damped spring smooths discrete mouse-wheel steps without lag
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 34,
    mass: 0.25,
    restDelta: 0.0005,
  });

  return (
    <div className="relative overflow-x-clip">
      {/* Scroll measurement sentinel (does not trap sticky elements) */}
      {!shouldReduceMotion && (
        <div
          ref={trackRef}
          className="absolute top-0 left-0 right-0 h-[120svh] sm:h-[120vh] pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Navigation anchors synchronized with transition phases */}
      <span id="home" className="absolute top-0 left-0 pointer-events-none" />
      <span
        id="about"
        className="absolute top-[90svh] sm:top-[92vh] left-0 pointer-events-none"
      />

      <Hero scrollYProgress={smoothProgress} />
      <About scrollYProgress={smoothProgress} />

      {/* Hold spacer: keeps About fixed in place before SoftwareDevelopment slides up */}
      {!shouldReduceMotion && (
        <div className="h-[120svh] sm:h-[120vh] pointer-events-none" aria-hidden="true" />
      )}

      {/* Following section (SoftwareDevelopment) slides upward over the fixed About section */}
      {children && (
        <div className="relative z-30 bg-[#fafcfd] shadow-[0_-24px_60px_rgba(3,15,35,0.14)]">
          {children}
        </div>
      )}
    </div>
  );
}
