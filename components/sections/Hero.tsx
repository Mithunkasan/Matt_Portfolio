"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { companyDetails } from "@/data/portfolioData";
import { FadeIn } from "../animations/FadeIn";
import { TextReveal } from "../animations/TextReveal";
import { Icon } from "../common/Icon";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";

const HERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface HeroProps {
  scrollYProgress?: MotionValue<number>;
}

export function Hero({ scrollYProgress: externalProgress }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress: localProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const progress = externalProgress ?? localProgress;

  // Left & right split-out scroll animations (completes in first ~40% of stage scroll)
  const leftExitX = useTransform(progress, [0.03, 0.4], ["0%", "-120%"]);
  const rightExitX = useTransform(progress, [0.03, 0.4], ["0%", "120%"]);
  const sideExitOpacity = useTransform(progress, [0.05, 0.36], [1, 0]);
  const sideExitScale = useTransform(progress, [0.03, 0.4], [1, 0.92]);

  // Fade out Hero's background layer so the About section emerges directly from the center
  const bgOpacity = useTransform(progress, [0.06, 0.36], [1, 0]);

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
      ref={sectionRef}
      className={`relative z-20 text-[#061e43] overflow-x-clip pointer-events-none ${
        shouldReduceMotion ? "min-h-screen" : "min-h-[145vh] lg:min-h-0 lg:sticky lg:top-0 lg:h-screen"
      }`}
    >
      <div className="sticky top-0 min-h-screen lg:h-screen flex items-center justify-center pt-16 pb-10 sm:pt-24 sm:pb-16 lg:pt-24 lg:pb-20 overflow-hidden">
        {/* Decorative Background Accents with Hardware Acceleration */}
        <motion.div
          style={shouldReduceMotion ? undefined : { opacity: bgOpacity }}
          className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none bg-[#fafcfd]"
        >
          <div className="absolute -top-16 -left-16 w-56 h-56 bg-gradient-to-br from-[#061e43]/10 to-blue-600/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-16 -right-16 w-56 h-56 bg-gradient-to-tr from-cyan-500/10 to-blue-500/5 rounded-full blur-3xl" />

          {/* Matrix Grid Lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,30,67,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,30,67,0.025)_1px,transparent_1px)] bg-[size:32px_32px]" />
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-12 items-center">
          {/* Left Side Content — Slides in from left, exits to left on scroll */}
          <motion.div
            className="lg:col-span-7 will-change-transform pointer-events-auto"
            style={
              shouldReduceMotion
                ? undefined
                : { x: leftExitX, opacity: sideExitOpacity, scale: sideExitScale }
            }
          >
            <motion.div
              className="space-y-4 text-center lg:text-left will-change-transform"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -140 }}
              whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.85, ease: HERO_EASE }}
            >
          <h1 className="text-2xl sm:text-4xl lg:text-[2.35rem] font-extrabold tracking-tight text-[#061e43] leading-[1.18] max-w-2xl mx-auto lg:mx-0">
            <TextReveal text="Building Scalable Systems" className="text-[#061e43] block mb-1" />
            <span className="text-[#061e43] block">
              For Global Enterprises
            </span>
          </h1>

          <FadeIn direction="up" delay={0.2}>
            <p className="text-sm sm:text-[15px] text-[#061e43]/80 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              {companyDetails.name} develops mission-critical web applications, high-throughput cloud backends, ecommerce infrastructures, and bespoke enterprise software for clients across{" "}
              <span className="font-semibold text-[#061e43]">
                {companyDetails.countriesServed.join(", ")}
              </span>
              .
            </p>
          </FadeIn>

          {/* CTA Buttons */}
          <FadeIn direction="up" delay={0.3} className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
            <button
              onClick={() => handleScrollTo("projects")}
              className="px-6 py-2.5 rounded-full font-bold bg-[#061e43] hover:bg-[#061e43]/90 text-white shadow-md shadow-[#061e43]/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer flex items-center gap-2 text-xs sm:text-sm"
            >
              Explore Production Systems
              <Icon name="ArrowRight" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <button
              onClick={() => handleScrollTo("contact")}
              className="px-6 py-2.5 rounded-full font-bold border border-[#061e43]/25 bg-white hover:bg-slate-50 text-[#061e43] transition-all cursor-pointer text-xs sm:text-sm shadow-2xs hover:scale-[1.02] active:scale-[0.98]"
            >
              Schedule Architecture Review
            </button>
          </FadeIn>

          {/* Stat Ticker */}
          <FadeIn direction="up" delay={0.4}>
            <div ref={ref} className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-[#061e43]/10 max-w-lg lg:max-w-none mx-auto lg:mx-0 text-center sm:text-left">
              {stats.map((stat, i) => (
                <div key={i} className="space-y-0.5">
                  <span className="block text-xl sm:text-2xl font-bold text-[#061e43] tracking-tight leading-none">
                    {inView ? (
                      <CountUp start={0} end={stat.value} duration={2} separator="," suffix={stat.suffix} />
                    ) : (
                      `0${stat.suffix}`
                    )}
                  </span>
                  <span className="block text-[10px] sm:text-[11px] font-medium text-[#061e43]/70 uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
            </FadeIn>
            </motion.div>
          </motion.div>

          {/* Right Side Visual — Slides in from right, exits to right on scroll */}
          <motion.div
            className="lg:col-span-5 will-change-transform"
            style={
              shouldReduceMotion
                ? undefined
                : { x: rightExitX, opacity: sideExitOpacity, scale: sideExitScale }
            }
          >
            <motion.div
              className="relative flex items-center justify-center w-full will-change-transform"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 140 }}
              whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.85, delay: 0.12, ease: HERO_EASE }}
            >
              <div className="relative w-full aspect-square max-w-[240px] sm:max-w-[360px] lg:max-w-[460px] mx-auto flex items-center justify-center">
                {/* Simple Modern Decorative Design (#84abc6) */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-10">
                  <div className="w-[74%] h-[74%] rounded-full bg-[#84abc6]/30" />
                  <div className="absolute w-[86%] h-[86%] rounded-full border border-[#84abc6]/45 translate-x-2 -translate-y-2" />
                  <div className="absolute top-[12%] right-[14%] w-4 h-4 rounded-full bg-[#84abc6]/65" />
                  <div className="absolute bottom-[14%] left-[12%] w-3 h-3 rounded-full bg-[#84abc6]/50" />
                </div>

                {/* Hero Image (borderless, no background) */}
                <div className="relative w-full h-full z-20 flex items-center justify-center select-none pointer-events-none">
                  <Image
                    src="/hero.png"
                    alt="Matt Engineering Solutions Architecture"
                    width={460}
                    height={460}
                    priority
                    className="w-full h-full object-contain filter drop-shadow-[0_14px_30px_rgba(6,30,67,0.14)]"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
