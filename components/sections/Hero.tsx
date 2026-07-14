"use client";

import React from "react";
import { companyDetails } from "@/data/portfolioData";
import { FadeIn } from "../animations/FadeIn";
import { TextReveal } from "../animations/TextReveal";
import { Icon } from "../common/Icon";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export function Hero() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const stats = [
    { label: "Delivered Projects", value: 150, suffix: "+" },
    { label: "Global Clients", value: 50, suffix: "+" },
    { label: "Offices Worldwide", value: 5, suffix: "" },
    { label: "Countries Served", value: 5, suffix: "" }
  ];

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-background transition-colors duration-300"
    >
      {/* Mockup Floating Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
        {/* Semicircles/Accents in corners matching reference image layout */}
        <div className="absolute -top-16 -left-16 w-48 h-48 bg-gradient-to-br from-blue-600/15 to-indigo-600/5 rounded-full blur-2xl" />
        <div className="absolute -bottom-16 -left-16 w-36 h-36 bg-gradient-to-tr from-cyan-500/15 to-blue-500/5 rounded-full blur-2xl" />
        <div className="absolute bottom-20 right-10 w-16 h-16 bg-cyan-400/10 rounded-full blur-md" />
        
        {/* Premium Animated Mesh Gradients */}
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            x: [0, 20, 0],
            y: [0, -20, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-blue-600/5 dark:bg-cyan-550/5 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            x: [0, -30, 0],
            y: [0, 20, 0]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-cyan-500/5 dark:bg-blue-650/5 blur-[120px]"
        />

        {/* Matrix Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.015)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:30px_30px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Content */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          <FadeIn direction="none" delay={0.1}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/15 dark:border-cyan-500/15 bg-blue-500/5 dark:bg-cyan-500/5 backdrop-blur-md text-[11px] font-bold tracking-widest text-blue-600 dark:text-cyan-400 uppercase">
              <Icon name="Sparkles" className="w-3.5 h-3.5 animate-spin" />
              Global Engineering Excellence
            </div>
          </FadeIn>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            <TextReveal text="Building Powerful Software" className="text-blue-600 dark:text-cyan-400 block mb-2" />
            <span className="text-slate-900 dark:text-white">
              For Businesses Worldwide
            </span>
          </h1>

          <FadeIn direction="up" delay={0.4}>
            <p className="text-base md:text-lg text-slate-655 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              {companyDetails.name} develops premium websites, enterprise applications, ecommerce platforms, and custom software solutions for clients across{" "}
              <span className="font-bold text-slate-900 dark:text-white">
                {companyDetails.countriesServed.join(", ")}
              </span>
              .
            </p>
          </FadeIn>

          {/* CTA Buttons - Redesigned as sleek pill shapes */}
          <FadeIn direction="up" delay={0.5} className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <button
              onClick={() => handleScrollTo("projects")}
              className="px-8 py-3.5 rounded-full font-bold bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-lg shadow-blue-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer flex items-center gap-2 text-sm"
            >
              Explore Projects
              <Icon name="ArrowRight" className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScrollTo("contact")}
              className="px-8 py-3.5 rounded-full font-bold border border-slate-300 dark:border-slate-800 bg-transparent hover:bg-slate-100 dark:hover:bg-slate-900/60 text-slate-800 dark:text-slate-200 transition-all cursor-pointer text-sm"
            >
              Contact Us
            </button>
          </FadeIn>

          {/* Stat Ticker */}
          <FadeIn direction="up" delay={0.6}>
            <div ref={ref} className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 border-t border-slate-200/50 dark:border-slate-800/50 max-w-lg lg:max-w-none mx-auto">
              {stats.map((stat, i) => (
                <div key={i} className="space-y-1">
                  <span className="block text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {inView ? (
                      <CountUp start={0} end={stat.value} duration={2.5} separator="," suffix={stat.suffix} />
                    ) : (
                      `0${stat.suffix}`
                    )}
                  </span>
                  <span className="block text-xs font-semibold text-slate-550 dark:text-slate-450 uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Right Side Image Blob Section */}
        <div className="lg:col-span-5 relative flex items-center justify-center w-full min-h-[380px] sm:min-h-[450px]">
          <FadeIn direction="left" delay={0.3} className="w-full">
            <div className="relative w-full aspect-square max-w-[450px] mx-auto flex items-center justify-center">
              {/* Background Organic Blob Shape */}
              <motion.div
                animate={{
                  borderRadius: [
                    "60% 40% 30% 70% / 60% 30% 70% 40%",
                    "40% 60% 50% 50% / 50% 40% 60% 50%",
                    "60% 40% 30% 70% / 60% 30% 70% 40%",
                  ],
                  rotate: [0, 15, 0],
                  scale: [1, 1.03, 1]
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute w-[82%] h-[82%] bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 dark:from-blue-500 dark:via-indigo-700 dark:to-cyan-400 opacity-90 blur-[0.5px] shadow-2xl"
                style={{ bottom: "4%", right: "4%" }}
              />

              {/* Top-Left Small Circle Accent */}
              <motion.div 
                animate={{ y: [0, -10, 0], scale: [1, 1.05, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="w-12 h-12 bg-blue-500/40 rounded-full absolute top-12 left-8 blur-[0.5px] z-10"
              />

              {/* Bottom-Right Small Circle Accent */}
              <motion.div 
                animate={{ y: [0, 8, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="w-8 h-8 bg-cyan-400/50 rounded-full absolute bottom-10 right-4 blur-[0.5px] z-10"
              />

              {/* Hero Image Pop-out (extends outside background blobs) */}
              <div className="relative w-full h-[108%] z-20 flex items-end justify-center pointer-events-none select-none">
                <img
                  src="/hero.png"
                  alt="Matt Engineering Solutions Hero Image"
                  className="w-full h-full object-contain -mb-2 select-none filter drop-shadow-[0_20px_50px_rgba(37,99,235,0.25)]"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
