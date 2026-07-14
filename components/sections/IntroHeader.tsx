"use client";

import React from "react";
import { motion } from "framer-motion";

interface IntroHeaderProps {
  scrollY: number;
  threshold: number;
  windowHeight: number;
}

export function IntroHeader({ scrollY, threshold, windowHeight }: IntroHeaderProps) {
  const p = Math.min(1, Math.max(0, scrollY / (threshold || 720)));
  const textOpacity = Math.max(0, 1 - p * 2.5);
  const scrollIndicatorOpacity = Math.max(0, 1 - p * 4);

  return (
    <section
      className="fixed inset-0 w-full h-screen z-0 overflow-hidden bg-black flex items-center justify-center select-none"
      style={{
        opacity: scrollY >= windowHeight ? 0 : 1,
        pointerEvents: scrollY >= windowHeight ? "none" : "auto",
        transition: "opacity 0.2s"
      }}
    >
      {/* Background Video */}
      <video
        src="/hero.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Dark Overlay Tint */}
      <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-[0.5px]" />

      {/* Intro Text */}
      <div 
        className="relative z-10 flex flex-col items-center text-center px-6 transition-all duration-100"
        style={{ opacity: textOpacity }}
      >
        {/* Spacer to push text below the centered avatar area */}
        <div style={{ height: "calc(35vh + 80px)" }} />
        
        <span className="text-xs uppercase tracking-[0.3em] font-black text-white/70 block mb-2 animate-[pulse_2s_infinite]">
          
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-[0.25em] uppercase drop-shadow-lg">
          Matt Engineering Solutions
        </h1>
        <div className="w-24 h-[1.5px] bg-white/30 mx-auto my-5 rounded-full" />
        <p className="text-[11px] sm:text-xs text-white/80 font-bold tracking-[0.25em] uppercase max-w-md mx-auto leading-relaxed">
          WE LEAD TO DIGITAL ERA
        </p>
      </div>

      {/* Scroll Mouse Indicator */}
      <div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 transition-all duration-100"
        style={{ opacity: scrollIndicatorOpacity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/60 flex items-start justify-center p-1.5 backdrop-blur-sm">
          <motion.div 
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-1.5 h-1.5 bg-white rounded-full"
          />
        </div>
        <div className="w-[1px] h-6 bg-gradient-to-b from-white/60 to-transparent" />
      </div>
    </section>
  );
}
