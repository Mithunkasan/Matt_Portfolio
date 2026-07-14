"use client";

import React from "react";
import { companyDetails } from "@/data/portfolioData";
import { FadeIn, Stagger } from "../animations/FadeIn";
import { Icon } from "../common/Icon";
import { GlassCard } from "../cards/GlassCard";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const yearsExp = companyDetails.getYearsOfExperience();

  const stats = [
    { label: "Projects Delivered", value: 150, suffix: "+", icon: "CheckCircle", color: "blue" },
    { label: "Global Clients", value: 50, suffix: "+", icon: "Users", color: "cyan" },
    { label: "Countries Served", value: 5, suffix: "", icon: "Globe", color: "emerald" },
    { label: "Office Locations", value: 5, suffix: "", icon: "MapPin", color: "orange" },
    { label: "Years Experience", value: yearsExp, suffix: "+", icon: "Sparkles", color: "pink" }
  ];

  return (
    <section
      id="about"
      className="py-24 bg-background border-b border-slate-205/60 dark:border-slate-800/60 transition-colors duration-300 relative overflow-hidden z-10"
    >
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: About Us Content */}
          <div className="lg:col-span-4 space-y-6">
            <FadeIn direction="up" delay={0.1}>
              <span className="text-xs uppercase tracking-widest font-black text-blue-650 dark:text-cyan-400">
                Who We Are
              </span>
            </FadeIn>

            <FadeIn direction="up" delay={0.2}>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                About Us
              </h2>
            </FadeIn>

            <div className="space-y-4 text-sm text-slate-650 dark:text-slate-400 leading-relaxed font-medium">
              <FadeIn direction="up" delay={0.3}>
                <p>
                  Matt Engineering Solutions is a global software development company specializing in custom digital solutions for businesses around the world.
                </p>
              </FadeIn>
              <FadeIn direction="up" delay={0.4}>
                <p>
                  From startups to enterprises, we deliver scalable websites, enterprise software, ecommerce platforms, automation systems, and cloud-based applications with a strong focus on quality, innovation, and long-term partnerships.
                </p>
              </FadeIn>
              <FadeIn direction="up" delay={0.5}>
                <p>
                  Our experienced development team combines modern technologies with creative thinking to build software that drives business growth.
                </p>
              </FadeIn>
            </div>

            {/* Mockup Curved Arrow pointing to the Center Card */}
            <FadeIn direction="up" delay={0.6} className="hidden lg:block pt-4 pr-10">
              <svg
                viewBox="0 0 200 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-36 h-20 text-slate-300 dark:text-slate-800 ml-auto transform translate-x-6"
              >
                <path
                  d="M10 80 C 60 80, 100 70, 150 20"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
                <path
                  d="M132 23 L150 20 L147 38"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </FadeIn>
          </div>

          {/* Center Column: Highlighted Card with Portrait Image */}
          <div className="lg:col-span-4 flex justify-center">
            <FadeIn direction="up" delay={0.3} className="w-full max-w-[380px]">
              <GlassCard
                glow
                glowColor="cyan"
                hoverEffect="lift"
                className="p-6 sm:p-8 bg-white/90 dark:bg-slate-900/35 border-slate-200/80 dark:border-slate-800/80 rounded-3xl flex flex-col items-center text-center shadow-xl dark:shadow-2xl/20 relative overflow-hidden"
              >
                {/* Globe Icon in Circle */}
                <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-705 dark:text-slate-200 mb-6 border border-slate-200/50 dark:border-slate-700/50">
                  <Icon name="Globe" className="w-6 h-6" />
                </div>

                {/* Big Stat */}
                <span className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-3">
                  150+
                </span>

                {/* Stat Caption */}
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 max-w-[240px] leading-relaxed mb-6">
                  Projects Delivered successfully to startup & enterprise clients worldwide.
                </p>

                {/* Vertical Portrait Photo */}
                <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden relative border border-slate-200/50 dark:border-slate-800/50 bg-slate-100 dark:bg-slate-950">
                  <img
                    src="/about.png"
                    alt="About Matt Engineering Solutions"
                    className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </GlassCard>
            </FadeIn>
          </div>

          {/* Right Column: Landscape Image and Highlights List */}
          <div className="lg:col-span-4 space-y-8">
            {/* Top landscape photo */}
            <FadeIn direction="up" delay={0.4}>
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden relative border border-slate-200/50 dark:border-slate-800/50 bg-slate-100 dark:bg-slate-950 shadow-md">
                <img
                  src="/about1.png"
                  alt="Our Team Workspace"
                  className="w-full h-full object-cover object-top filter grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </FadeIn>

            {/* Core Highlights List */}
            <div className="space-y-5">
              {companyDetails.highlights.slice(0, 3).map((highlight, idx) => {
                // Pick different icons for variety
                const icons = ["Sparkles", "Target", "ShieldCheck"];
                const iconName = icons[idx] || "CheckCircle";
                
                return (
                  <FadeIn key={idx} direction="up" delay={0.5 + idx * 0.1} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-slate-900 text-white dark:bg-slate-800 dark:text-slate-100 flex items-center justify-center shrink-0 border border-slate-800 dark:border-slate-700/80 shadow-md">
                      <Icon name={iconName} className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                        {highlight.title}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                        {highlight.description}
                      </p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>

        </div>

        {/* Bottom Row - Complete Stats Counters Grid */}
        <div ref={ref} className="mt-20 pt-10 border-t border-slate-200/60 dark:border-slate-800/50 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 text-center">
          {stats.map((stat, idx) => (
            <FadeIn key={idx} direction="up" delay={0.1 + idx * 0.05} className="space-y-2">
              <div className="flex justify-center text-blue-650 dark:text-cyan-400">
                <Icon name={stat.icon} className="w-6 h-6" />
              </div>
              <span className="block text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {inView ? (
                  <CountUp start={0} end={stat.value} duration={2} separator="," suffix={stat.suffix} />
                ) : (
                  `0${stat.suffix}`
                )}
              </span>
              <span className="block text-xs font-bold text-slate-500 dark:text-slate-450 uppercase tracking-wider">
                {stat.label}
              </span>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
