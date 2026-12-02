"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Icon } from "../common/Icon";

export function IntroHeader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isPastIntro, setIsPastIntro] = useState(false);

  const { scrollY } = useScroll();

  // GPU-accelerated transforms
  const opacity = useTransform(scrollY, [0, 500, 750], [1, 0.4, 0]);
  const y = useTransform(scrollY, [0, 750], [0, -120]);
  const scale = useTransform(scrollY, [0, 750], [1, 0.95]);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      const windowHeight = typeof window !== "undefined" ? window.innerHeight : 800;
      const past = latest > windowHeight;
      setIsPastIntro(past);

      // Stop decoding and playing video when user is reading the page below
      if (videoRef.current) {
        if (past && !videoRef.current.paused) {
          videoRef.current.pause();
        } else if (!past && videoRef.current.paused && !shouldReduceMotion) {
          videoRef.current.play().catch(() => {});
        }
      }
    });

    return () => unsubscribe();
  }, [scrollY, shouldReduceMotion]);

  const scrollToContent = () => {
    const el = document.getElementById("home");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={containerRef}
      style={{ display: isPastIntro ? "none" : "flex" }}
      className="fixed inset-0 w-full h-screen z-0 overflow-hidden bg-[#030f23] items-center justify-center select-none"
    >
      {/* Background Video (paused & hidden when scrolled past) */}
      {!shouldReduceMotion && (
        <video
          ref={videoRef}
          src="/hero.mp4"
          poster="/hero.png"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-45"
        />
      )}

      {/* High-End Architectural Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030f23]/90 via-[#061e43]/75 to-[#030f23]/95 backdrop-blur-[1px]" />

      {/* Subtle Matrix Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Main Content Area */}
      <motion.div
        style={shouldReduceMotion ? {} : { opacity, y, scale }}
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto"
      >
        {/* Central Logo Emblem */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 p-3 mb-6 shadow-2xl flex items-center justify-center group relative">
          <Image
            src="/Matt_logo.png"
            alt="Matt Engineering Solutions Logo"
            width={80}
            height={80}
            priority
            className="w-full h-full object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Brand Headline */}
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-[0.06em] uppercase drop-shadow-md leading-tight max-w-3xl">
          Matt Engineering Solutions
        </h1>

        <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto my-4 rounded-full" />

        {/* Subtitle */}
        <p className="text-xs sm:text-sm text-slate-200/90 font-medium tracking-[0.08em] uppercase max-w-xl mx-auto leading-relaxed">
          Architecting Enterprise Software • Scalable Cloud Systems • Custom Applications
        </p>

        {/* Quick Access Action Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={scrollToContent}
            className="px-6 py-2.5 rounded-full bg-white text-[#061e43] font-bold text-xs uppercase tracking-wider hover:bg-slate-100 transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2"
          >
            Enter Platform
            <Icon name="ArrowRight" className="w-3.5 h-3.5" />
          </button>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById("projects");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-6 py-2.5 rounded-full border border-white/30 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-all backdrop-blur-sm cursor-pointer"
          >
            Case Studies
          </a>
        </div>
      </motion.div>

      {/* Scroll Down Affordance */}
      <button
        onClick={scrollToContent}
        aria-label="Scroll to content"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-10 opacity-75 hover:opacity-100 transition-opacity"
      >
        <span className="text-[9px] uppercase tracking-[0.25em] text-white/60 font-sans">Scroll</span>
        <div className="w-5 h-9 rounded-full border border-white/40 flex items-start justify-center p-1 backdrop-blur-sm">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-2 bg-white rounded-full"
          />
        </div>
      </button>
    </section>
  );
}

