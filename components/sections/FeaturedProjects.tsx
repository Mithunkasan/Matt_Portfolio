"use client";

import React, { useRef, useState, useEffect } from "react";
import { projectsData } from "@/data/portfolioData";
import { ProjectCard } from "../cards/ProjectCard";
import { FadeIn } from "../animations/FadeIn";
import { motion, useScroll, useTransform } from "framer-motion";

export function FeaturedProjects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const [scrollWidth, setScrollWidth] = useState(0);

  // Track the scroll of the entire container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Measure the row content size to scroll it fully to the left end
  useEffect(() => {
    const updateWidth = () => {
      if (rowRef.current) {
        const totalWidth = rowRef.current.scrollWidth;
        const visibleWidth = window.innerWidth;
        // Calculate max translation offset
        const maxScroll = totalWidth - visibleWidth + 120; // Include left/right viewport offset
        setScrollWidth(Math.max(0, maxScroll));
      }
    };

    updateWidth();
    const timer = setTimeout(updateWidth, 200); // Wait for components to lay out fully
    window.addEventListener("resize", updateWidth);
    
    return () => {
      window.removeEventListener("resize", updateWidth);
      clearTimeout(timer);
    };
  }, []);

  // Map vertical scroll progress to horizontal translation
  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollWidth]);

  return (
    <section id="projects" className="relative transition-colors duration-300">
      
      {/* DESKTOP VIEWPORT: Pinned Sticky Horizontal Scrolling showcase */}
      <div ref={containerRef} className="hidden lg:block h-[300vh] relative bg-slate-950">
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden z-10">
          
          {/* Header Block inside sticky viewport */}
          <div className="max-w-7xl mx-auto px-12 w-full mb-8 space-y-3">
            <FadeIn direction="up">
              <span className="text-xs uppercase tracking-widest font-black text-cyan-400">
                Case Studies
              </span>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Featured Live Projects
              </h2>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <p className="text-sm text-slate-400 max-w-xl">
                Explore real-world software solutions engineered for production. Each project solves real challenges for our global clients.
              </p>
            </FadeIn>
          </div>

          {/* Scrolling Row */}
          <div className="w-full">
            <motion.div
              ref={rowRef}
              style={{ x }}
              className="flex gap-8 px-12 w-max"
            >
              {projectsData.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </motion.div>
          </div>

        </div>
      </div>

      {/* MOBILE / TABLET VIEWPORT: Native Swipe-able Horizontal Carousel */}
      <div className="block lg:hidden py-20 bg-slate-950 relative overflow-hidden z-10">
        <div className="px-6 space-y-8">
          
          {/* Header Block */}
          <div className="space-y-3">
            <FadeIn direction="up">
              <span className="text-xs uppercase tracking-widest font-black text-cyan-400">
                Case Studies
              </span>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <h2 className="text-2xl font-extrabold text-white tracking-tight">
                Featured Live Projects
              </h2>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <p className="text-xs text-slate-400 max-w-md leading-relaxed">
                Explore real-world software solutions engineered for production. Each project solves real challenges for our global clients.
              </p>
            </FadeIn>
          </div>

          {/* Swipe-able Row */}
          <div className="flex overflow-x-auto gap-6 pb-6 pt-2 snap-x snap-mandatory scrollbar-none scroll-smooth">
            {projectsData.map((project) => (
              <div key={project.title} className="snap-center shrink-0">
                <ProjectCard project={project} />
              </div>
            ))}
          </div>

        </div>
      </div>

    </section>
  );
}
