"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { companyDetails } from "@/data/portfolioData";
import { FadeIn } from "../animations/FadeIn";
import { Icon } from "../common/Icon";
import { GlassCard } from "../cards/GlassCard";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface AboutProps {
  scrollYProgress?: MotionValue<number>;
}

export function About({ scrollYProgress: externalProgress }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const shouldReduceMotion = useReducedMotion();
  const yearsExp = companyDetails.getYearsOfExperience();

  const { scrollYProgress: localProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.45", "start start"],
  });

  const progress = externalProgress ?? localProgress;

  // Emerge from center during 0.04 -> 0.42, then remain fixed at scale 1 / opacity 1
  const emergeScale = useTransform(progress, [0.04, 0.42], [0.42, 1]);
  const emergeOpacity = useTransform(progress, [0.04, 0.18, 0.4], [0, 0.45, 1]);
  const emergeRadius = useTransform(progress, [0.04, 0.38, 0.42], [36, 10, 0]);

  const stats = [
    { label: "Projects Delivered", value: 150, suffix: "+", icon: "CheckCircle" },
    { label: "Global Clients", value: 50, suffix: "+", icon: "Users" },
    { label: "Countries Served", value: 5, suffix: "", icon: "Globe" },
    { label: "Office Locations", value: 5, suffix: "", icon: "MapPin" },
    { label: "Years Experience", value: yearsExp, suffix: "+", icon: "Sparkles" }
  ];

  return (
    <section
      ref={sectionRef}
      className={`py-24 lg:py-20 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative overflow-hidden z-10 ${
        shouldReduceMotion ? "" : "-mt-[100vh] lg:sticky lg:top-0 lg:min-h-screen lg:flex lg:items-center"
      }`}
    >
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : {
                scale: emergeScale,
                opacity: emergeOpacity,
                borderRadius: emergeRadius,
                transformOrigin: "center center",
              }
        }
        className="relative w-full will-change-transform"
      >
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-blue-500/[0.03] blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Mission & Senior Philosophy */}
          <div className="lg:col-span-5 space-y-6">
            <FadeIn direction="up">
              <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight leading-snug">
                Architecting Long-Term Digital Value
              </h2>
            </FadeIn>

            <div className="space-y-3.5 text-sm sm:text-[15px] text-[#061e43]/80 leading-relaxed font-normal">
              <FadeIn direction="up" delay={0.1}>
                <p>
                  Matt Engineering Solutions is an international custom software development consultancy dedicated to architecting dependable, mission-critical digital systems.
                </p>
              </FadeIn>
              <FadeIn direction="up" delay={0.2}>
                <p>
                  From ambitious ventures to multinational enterprises, we engineer scalable cloud infrastructures, responsive web applications, secure ecommerce engines, and business automations that deliver measurable impact.
                </p>
              </FadeIn>
              <FadeIn direction="up" delay={0.3}>
                <p>
                  Rooted in over {yearsExp} years of collective software craftsmanship, our team pairs rigorous system architecture with clean, human-centered UI/UX design.
                </p>
              </FadeIn>
            </div>
          </div>

          {/* Center Column: Portrait & Credibility Card */}
          <div className="lg:col-span-3 flex justify-center">
            <FadeIn direction="up" delay={0.3} className="w-full">
              <GlassCard
                glow
                glowColor="default"
                hoverEffect="lift"
                className="p-6 bg-white/90 border-[#061e43]/15 rounded-3xl flex flex-col items-center text-center shadow-md relative overflow-hidden"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#061e43]/5 flex items-center justify-center text-[#061e43] mb-4 border border-[#061e43]/10">
                  <Icon name="Globe" className="w-6 h-6" />
                </div>

                <span className="text-3xl font-bold text-[#061e43] tracking-tight mb-1">
                  150+
                </span>

                <p className="text-xs font-bold text-[#061e43]/70 uppercase tracking-wider mb-5">
                  Projects Shipped Worldwide
                </p>

                <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden relative border border-[#061e43]/10 bg-slate-100 shadow-2xs">
                  <Image
                    src="/anisir-img.png"
                    alt="Ani Sir"
                    fill
                    sizes="(max-width: 1024px) 100vw, 320px"
                    loading="lazy"
                    className="object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </GlassCard>
            </FadeIn>
          </div>

          {/* Right Column: Workplace & Highlights */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
            <div className="w-full max-w-[280px] space-y-6">
              <FadeIn direction="up" delay={0.4}>
                <div className="w-full aspect-[2/3] rounded-2xl overflow-hidden relative border border-[#061e43]/10 bg-slate-100 shadow-xs">
                  <Image
                    src="/asharsirimg.png"
                    alt="Ashar Sir"
                    fill
                    sizes="(max-width: 1024px) 100vw, 280px"
                    loading="lazy"
                    className="object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </FadeIn>

              <div className="space-y-4">
                {companyDetails.highlights.slice(0, 3).map((highlight, idx) => {
                  const icons = ["Sparkles", "Target", "ShieldCheck"];
                  const iconName = icons[idx] || "CheckCircle";

                  return (
                    <FadeIn key={idx} direction="up" delay={0.5 + idx * 0.08} className="flex gap-3.5 items-start">
                      <div className="w-9 h-9 rounded-xl bg-[#061e43] text-white flex items-center justify-center shrink-0 border border-[#061e43] shadow-xs">
                        <Icon name={iconName} className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-sm font-bold text-[#061e43] leading-tight">
                          {highlight.title}
                        </h4>
                        <p className="text-xs text-[#061e43]/70 leading-relaxed font-medium">
                          {highlight.description}
                        </p>
                      </div>
                    </FadeIn>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row - Complete Stats Grid */}
        <div ref={ref} className="mt-18 pt-10 border-t border-[#061e43]/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
          {stats.map((stat, idx) => (
            <FadeIn key={idx} direction="up" delay={0.1 + idx * 0.05} className="space-y-2">
              <div className="flex justify-center text-[#061e43]/80">
                <Icon name={stat.icon} className="w-5 h-5" />
              </div>
              <span className="block text-2xl font-bold text-[#061e43] tracking-tight">
                {inView ? (
                  <CountUp start={0} end={stat.value} duration={2} separator="," suffix={stat.suffix} />
                ) : (
                  `0${stat.suffix}`
                )}
              </span>
              <span className="block text-[11px] font-bold text-[#061e43]/70 uppercase tracking-wider font-sans">
                {stat.label}
              </span>
            </FadeIn>
          ))}
        </div>
      </div>
      </motion.div>
    </section>
  );
}

