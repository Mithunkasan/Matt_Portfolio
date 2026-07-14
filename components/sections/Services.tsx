"use client";

import React, { useState, useRef, useEffect } from "react";
import { servicesData } from "@/data/portfolioData";
import { Service } from "@/types/portfolio";
import { GlassCard } from "../cards/GlassCard";
import { Icon } from "../common/Icon";
import { FadeIn } from "../animations/FadeIn";
import { motion, useScroll, useTransform } from "framer-motion";

interface AnimatedServiceCardProps {
  service: Service;
  index: number;
  total: number;
  scrollYProgress: any;
}

function AnimatedServiceCard({ service, index, total, scrollYProgress }: AnimatedServiceCardProps) {
  // Dynamically calculate range based on total
  const step = 0.85 / total; // Leaves some buffer at the end of the scroll
  const startEnter = Math.max(0.001, index * step);
  const endEnter = startEnter + step;
  const startExit = endEnter + step * 0.4;
  const endExit = Math.min(0.999, startExit + step);

  const isLast = index === total - 1;

  const yValues = isLast 
    ? [350, 350, 0, 0, 0, 0]
    : [350, 350, 0, 0, -350, -350];

  const opacityValues = isLast
    ? [0, 0, 1, 1, 1, 1]
    : [0, 0, 1, 1, 0, 0];

  const scaleValues = isLast
    ? [0.92, 0.92, 1, 1, 1, 1]
    : [0.92, 0.92, 1, 1, 0.92, 0.92];

  const ranges = [0, startEnter, endEnter, startExit, endExit, 1];

  const y = useTransform(scrollYProgress, ranges, yValues);
  const opacity = useTransform(scrollYProgress, ranges, opacityValues);
  const scale = useTransform(scrollYProgress, ranges, scaleValues);

  return (
    <motion.div
      style={{ y, opacity, scale }}
      className="absolute inset-0 h-full w-full"
    >
      <GlassCard
        hoverEffect="glow"
        className="h-full p-6 bg-slate-900/60 dark:bg-slate-950/60 border-slate-800/80 backdrop-blur-md flex flex-col justify-between group cursor-pointer"
      >
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div>
            <div className="mb-4 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20 border border-blue-500/20 dark:border-cyan-500/30 flex items-center justify-center text-blue-600 dark:text-cyan-400 group-hover:scale-110 transition-transform duration-300">
              <Icon name={service.icon} className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors duration-300">
              {service.title}
            </h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed font-medium">
              {service.description}
            </p>
          </div>
          <div className="mt-4 flex items-center text-xs font-semibold text-blue-600 dark:text-cyan-400 opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
            Learn More
            <Icon name="ArrowRight" className="w-3.5 h-3.5 ml-1" />
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Track scroll of the entire container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth background globe rotation
  const globeRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  // Mobile filtering
  const filteredServices = servicesData.filter((service) =>
    service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalServices = servicesData.length;

  return (
    <div ref={containerRef} className="relative">
      
      {/* DESKTOP VIEWPORT: Scroll-Linked Sticky Presentation */}
      <div className="hidden lg:block h-[700vh] relative bg-slate-950">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden z-10 select-none">
          
          {/* Centered Rotating Globe Background */}
          <motion.div
            style={{ rotate: globeRotate }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] pointer-events-none z-0"
          >
            <img
              src="/service.png"
              alt="Rotating Globe"
              className="w-full h-full object-contain opacity-55 dark:opacity-40"
            />
          </motion.div>

          {/* Centered Text Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-6 max-w-3xl mx-auto pointer-events-none">
            <span className="border border-white/20 bg-white/5 rounded-full px-4 py-1.5 text-[10px] font-black tracking-[0.25em] text-slate-350 uppercase mb-5 flex items-center gap-2 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Core Capabilities
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-[0.2em] uppercase leading-tight max-w-2xl drop-shadow-lg">
              Premium Engineering <br /> Services
            </h2>
            <p className="text-xs text-slate-400 font-bold tracking-[0.15em] uppercase max-w-lg mt-6 leading-relaxed">
              We design, build, deploy, and scale world-class applications tailored for business automation, client growth, and enterprise performance.
            </p>
          </div>

          {/* Left Slot: Absolute Stack for Even Indexed Cards */}
          <div className="absolute left-[8%] xl:left-[12%] top-1/2 -translate-y-1/2 w-[340px] h-[280px] z-20">
            {servicesData.map((service, idx) => {
              if (idx % 2 !== 0) return null; // Only evens on left
              
              return (
                <AnimatedServiceCard 
                  key={service.id} 
                  service={service} 
                  index={idx} 
                  total={totalServices}
                  scrollYProgress={scrollYProgress} 
                />
              );
            })}
          </div>

          {/* Right Slot: Absolute Stack for Odd Indexed Cards */}
          <div className="absolute right-[8%] xl:right-[12%] top-1/2 -translate-y-1/2 w-[340px] h-[280px] z-20">
            {servicesData.map((service, idx) => {
              if (idx % 2 === 0) return null; // Only odds on right
              
              return (
                <AnimatedServiceCard 
                  key={service.id} 
                  service={service} 
                  index={idx} 
                  total={totalServices}
                  scrollYProgress={scrollYProgress} 
                />
              );
            })}
          </div>

        </div>
      </div>

      {/* MOBILE / TABLET VIEWPORT: Standard Scrolling List with Sticky Background Globe */}
      <div className="block lg:hidden py-20 bg-slate-950 relative overflow-hidden z-10">
        
        {/* Sticky Background Globe for Mobile */}
        {isClient && (
          <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
            <motion.div
              style={{ rotate: globeRotate }}
              className="w-80 h-80 opacity-20 pointer-events-none select-none sticky top-1/3"
            >
              <img
                src="/service.png"
                alt="Rotating Globe Mobile"
                className="w-full h-full object-contain"
              />
            </motion.div>
          </div>
        )}

        <div className="max-w-xl mx-auto px-6 relative z-10 space-y-12">
          
          {/* Header */}
          <div className="text-center space-y-4">
            <FadeIn direction="up">
              <span className="text-xs uppercase tracking-widest font-black text-cyan-400">
                Core Capabilities
              </span>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <h2 className="text-3xl font-extrabold text-white tracking-tight">
                Premium Engineering Services
              </h2>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <p className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
                We design, build, deploy, and scale world-class applications tailored for business automation, client growth, and enterprise performance.
              </p>
            </FadeIn>

            {/* Mobile Search Bar */}
            <FadeIn direction="up" delay={0.3} className="pt-4 max-w-xs mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2.5 pl-10 text-xs rounded-xl bg-slate-900 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors shadow-sm"
                />
                <Icon name="Globe" className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              </div>
            </FadeIn>
          </div>

          {/* Mobile Grid */}
          {filteredServices.length > 0 ? (
            <div className="space-y-6">
              {filteredServices.map((service, idx) => (
                <FadeIn 
                  key={service.id} 
                  direction={idx % 2 === 0 ? "left" : "right"} 
                  delay={0.1}
                >
                  <GlassCard
                    hoverEffect="glow"
                    className="p-6 bg-slate-900/50 border-slate-800/80 backdrop-blur-sm group cursor-pointer"
                  >
                    <div className="relative z-10 flex flex-col h-full justify-between">
                      <div>
                        <div className="mb-4 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 dark:border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                          <Icon name={service.icon} className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-400 transition-colors duration-300">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center text-xs font-semibold text-cyan-400 opacity-100 transition-all duration-300">
                        Learn More
                        <Icon name="ArrowRight" className="w-3.5 h-3.5 ml-1" />
                      </div>
                    </div>
                  </GlassCard>
                </FadeIn>
              ))}
            </div>
          ) : (
            <FadeIn direction="none" className="text-center py-12">
              <span className="block text-slate-500 text-sm font-semibold mb-2">
                No services found matching &quot;{searchTerm}&quot;
              </span>
              <button
                onClick={() => setSearchTerm("")}
                className="text-xs font-bold text-cyan-400 hover:underline cursor-pointer"
              >
                Reset Search Filter
              </button>
            </FadeIn>
          )}

        </div>
      </div>

    </div>
  );
}
