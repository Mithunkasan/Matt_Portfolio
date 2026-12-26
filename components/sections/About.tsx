"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { companyDetails } from "@/data/portfolioData";
import { Icon } from "../common/Icon";
import { GlassCard } from "../cards/GlassCard";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import {
  motion,
  MotionValue,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";

interface AboutProps {
  scrollYProgress?: MotionValue<number>;
}

export function About({ scrollYProgress: externalProgress }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const shouldReduceMotion = useReducedMotion();
  const yearsExp = companyDetails.getYearsOfExperience();
  const fallbackProgress = useMotionValue(0);

  const progress = externalProgress ?? fallbackProgress;

  // Expand smoothly from the center via clipPath (starts immediately with scroll, finishes at 72%)
  const clipInset = useTransform(progress, [0, 0.72], [50, 0]);
  const clipRadius = useTransform(progress, [0, 0.62, 0.72], [32, 14, 0]);
  const clipPath = useMotionTemplate`inset(${clipInset}% ${clipInset}% ${clipInset}% ${clipInset}% round ${clipRadius}px)`;

  const stats = [
    { label: "Projects Delivered", value: 150, suffix: "+", icon: "CheckCircle" },
    { label: "Global Clients", value: 50, suffix: "+", icon: "Users" },
    { label: "Countries Served", value: 5, suffix: "", icon: "Globe" },
    { label: "Office Locations", value: 5, suffix: "", icon: "MapPin" },
    { label: "Years Experience", value: yearsExp, suffix: "+", icon: "Sparkles" }
  ];

  return (
    <motion.section
      ref={sectionRef}
      style={shouldReduceMotion ? undefined : { clipPath, willChange: "clip-path" }}
      className={`bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-20 ${
        shouldReduceMotion
          ? "pt-24 pb-12 overflow-hidden"
          : "-mt-[100svh] sm:-mt-[100vh] sticky top-0 h-[100svh] sm:h-screen overflow-hidden"
      }`}
    >
      <div
        className={
          shouldReduceMotion
            ? "relative w-full"
            : "h-full w-full pt-[72px] sm:pt-[80px] xl:pt-[84px] pb-3 sm:pb-6 flex flex-col"
        }
      >
        <div className="relative w-full my-auto">
          <div className="absolute top-1/3 right-0 w-80 h-80 bg-[radial-gradient(circle,rgba(59,130,246,0.04)_0%,transparent_70%)] rounded-full pointer-events-none" />

          <div className="max-w-7xl mx-auto px-3.5 sm:px-6">
            <div className="grid grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-6 lg:gap-8 xl:gap-12 items-start lg:items-center">
              {/* Left Column: Mission & Senior Philosophy */}
              <div className="col-span-2 lg:col-span-5 space-y-1.5 sm:space-y-3 xl:space-y-4">
                <h2 className="text-lg sm:text-2xl lg:text-[1.75rem] xl:text-[2rem] font-bold text-[#061e43] tracking-tight leading-snug">
                  Architecting Long-Term Digital Value
                </h2>

                <div className="space-y-1.5 sm:space-y-2.5 xl:space-y-3.5 text-[11px] sm:text-sm xl:text-[15px] text-[#061e43]/80 leading-snug sm:leading-relaxed font-normal">
                  <p>
                    Matt Engineering Solutions is an international custom software development consultancy dedicated to architecting dependable, mission-critical digital systems.
                  </p>
                  <p>
                    From ambitious ventures to multinational enterprises, we engineer scalable cloud infrastructures, responsive web applications, secure ecommerce engines, and business automations that deliver measurable impact.
                  </p>
                  <p>
                    Rooted in over {yearsExp} years of collective software craftsmanship, our team pairs rigorous system architecture with clean, human-centered UI/UX design.
                  </p>
                </div>
              </div>

              {/* Center Column: Portrait & Credibility Card */}
              <div className="col-span-1 lg:col-span-3 flex justify-center">
                <div className="w-full">
                  <GlassCard
                    glow
                    glowColor="default"
                    hoverEffect="lift"
                    className="p-2.5 sm:p-4 xl:p-5 bg-white/90 border-[#061e43]/15 rounded-2xl sm:rounded-3xl flex flex-col items-center text-center shadow-md relative overflow-hidden"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 xl:w-11 xl:h-11 rounded-xl sm:rounded-2xl bg-[#061e43]/5 flex items-center justify-center text-[#061e43] mb-1.5 sm:mb-2.5 xl:mb-3 border border-[#061e43]/10">
                      <Icon name="Globe" className="w-4 h-4 sm:w-5 sm:h-5 xl:w-6 xl:h-6" />
                    </div>

                    <span className="text-lg sm:text-2xl xl:text-3xl font-bold text-[#061e43] tracking-tight mb-0.5">
                      150+
                    </span>

                    <p className="text-[9px] sm:text-[11px] xl:text-xs font-bold text-[#061e43]/70 uppercase tracking-wider mb-2 sm:mb-3 xl:mb-4">
                      Projects Shipped Worldwide
                    </p>

                    <div className="w-full h-[105px] sm:h-[180px] lg:h-[185px] xl:h-[225px] 2xl:h-[260px] rounded-xl sm:rounded-2xl overflow-hidden relative border border-[#061e43]/10 bg-slate-100 shadow-2xs">
                      <Image
                        src="/anisir-img.png"
                        alt="Ani Sir"
                        fill
                        priority
                        sizes="(max-width: 1024px) 50vw, 320px"
                        className="object-cover object-top transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  </GlassCard>
                </div>
              </div>

              {/* Right Column: Workplace & Highlights */}
              <div className="col-span-1 lg:col-span-4 flex flex-col items-center lg:items-start">
                <div className="w-full sm:max-w-[240px] lg:max-w-[250px] xl:max-w-[270px] space-y-2 sm:space-y-3 xl:space-y-4">
                  <div className="w-full h-[105px] sm:h-[180px] lg:h-[190px] xl:h-[235px] 2xl:h-[270px] rounded-xl sm:rounded-2xl overflow-hidden relative border border-[#061e43]/10 bg-slate-100 shadow-xs">
                    <Image
                      src="/asharsirimg.png"
                      alt="Ashar Sir"
                      fill
                      priority
                      sizes="(max-width: 1024px) 50vw, 280px"
                      className="object-cover object-top transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  <div className="space-y-1.5 sm:space-y-2.5 xl:space-y-3">
                    {companyDetails.highlights.slice(0, 3).map((highlight, idx) => {
                      const icons = ["Sparkles", "Target", "ShieldCheck"];
                      const iconName = icons[idx] || "CheckCircle";

                      return (
                        <div key={idx} className="flex gap-2 sm:gap-3 items-start">
                          <div className="w-6 h-6 sm:w-8 sm:h-8 xl:w-9 xl:h-9 rounded-lg sm:rounded-xl bg-[#061e43] text-white flex items-center justify-center shrink-0 border border-[#061e43] shadow-xs">
                            <Icon name={iconName} className="w-3 h-3 sm:w-3.5 sm:h-3.5 xl:w-4 xl:h-4" />
                          </div>
                          <div className="space-y-0.5 min-w-0">
                            <h4 className="text-[10.5px] sm:text-xs xl:text-sm font-bold text-[#061e43] leading-tight">
                              {highlight.title}
                            </h4>
                            <p className="text-[9.5px] sm:text-[11px] xl:text-xs text-[#061e43]/70 leading-tight sm:leading-snug font-medium line-clamp-2 sm:line-clamp-none">
                              {highlight.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row - Complete Stats Grid */}
            <div ref={ref} className="mt-3 pt-2.5 sm:mt-5 sm:pt-4 xl:mt-7 xl:pt-5 border-t border-[#061e43]/10 grid grid-cols-5 gap-1.5 sm:gap-5 text-center">
              {stats.map((stat, idx) => (
                <div key={idx} className="space-y-0.5 sm:space-y-1">
                  <div className="flex justify-center text-[#061e43]/80">
                    <Icon name={stat.icon} className="w-3.5 h-3.5 sm:w-4 sm:h-4 xl:w-5 xl:h-5" />
                  </div>
                  <span className="block text-sm sm:text-xl xl:text-2xl font-bold text-[#061e43] tracking-tight">
                    {inView ? (
                      <CountUp start={0} end={stat.value} duration={2} separator="," suffix={stat.suffix} />
                    ) : (
                      `0${stat.suffix}`
                    )}
                  </span>
                  <span className="block text-[8px] sm:text-[10px] xl:text-[11px] font-bold text-[#061e43]/70 uppercase tracking-wider font-sans leading-tight">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

