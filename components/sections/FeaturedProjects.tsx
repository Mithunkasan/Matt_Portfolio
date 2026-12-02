"use client";

import React, { useState, useRef, useMemo } from "react";
import { projectsData } from "@/data/portfolioData";
import { ProjectCard } from "../cards/ProjectCard";
import { FadeIn } from "../animations/FadeIn";
import { RollingCard } from "../animations/CardAnimations";
import { Icon } from "../common/Icon";
import { Sparkles } from "lucide-react";

export function FeaturedProjects() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projectsData;
    if (activeCategory === "aiml") {
      return projectsData.filter(
        (p) =>
          p.category.toLowerCase().includes("ai") ||
          p.category.toLowerCase().includes("hardware") ||
          p.category.toLowerCase().includes("vision") ||
          p.category.toLowerCase().includes("predictive") ||
          p.category.toLowerCase().includes("fintech") ||
          p.technologies.some((t) =>
            [
              "Python",
              "PyTorch",
              "CNN",
              "YOLOv8",
              "XGBoost",
              "Deep Learning",
              "Verilog",
              "Machine Learning",
            ].includes(t)
          )
      );
    }
    if (activeCategory === "web") {
      return projectsData.filter(
        (p) =>
          p.category.includes("Platform") ||
          p.category.includes("Ecommerce") ||
          p.category.includes("Coaching") ||
          p.category.includes("Agency")
      );
    }
    if (activeCategory === "research") {
      return projectsData.filter(
        (p) =>
          p.category.includes("Academic") ||
          p.category.includes("Medical") ||
          p.title.includes("Journal")
      );
    }
    return projectsData;
  }, [activeCategory]);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scrollBy = (offset: number) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  return (
    <section
      id="projects"
      className="py-24 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-3 max-w-2xl">
            <FadeIn direction="up">
              <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight">
                Featured Live Implementations
              </h2>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <p className="text-xs sm:text-sm text-[#061e43]/75 leading-relaxed font-normal">
                Explore real-world software architectures and AI/ML models engineered for high availability
                and production scale. Each solution solves concrete business and technical challenges.
              </p>
            </FadeIn>
          </div>

          {/* Navigation Controls */}
          <FadeIn direction="left" className="flex items-center gap-2.5 self-start md:self-end">
            <button
              onClick={() => scrollBy(-480)}
              disabled={!canScrollLeft}
              className="p-3 rounded-full border border-[#061e43]/20 bg-white text-[#061e43] hover:bg-[#061e43] hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-xs cursor-pointer focus:outline-none"
              aria-label="Scroll projects left"
            >
              <Icon name="ArrowRight" className="w-4 h-4 rotate-180" />
            </button>
            <button
              onClick={() => scrollBy(480)}
              disabled={!canScrollRight}
              className="p-3 rounded-full border border-[#061e43]/20 bg-white text-[#061e43] hover:bg-[#061e43] hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-xs cursor-pointer focus:outline-none"
              aria-label="Scroll projects right"
            >
              <Icon name="ArrowRight" className="w-4 h-4" />
            </button>
          </FadeIn>
        </div>

        {/* Filter Category Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {[
            { id: "all", label: "All Projects", count: projectsData.length },
            { id: "aiml", label: "AI & Machine Learning", count: 6 },
            { id: "web", label: "Web & Enterprise", count: 4 },
            { id: "research", label: "Research & Healthcare", count: 2 },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-sans font-bold transition-all duration-150 cursor-pointer flex items-center gap-2 ${
                activeCategory === cat.id
                  ? "bg-[#061e43] text-white shadow-xs"
                  : "bg-white text-[#061e43]/70 border border-[#061e43]/15 hover:border-[#061e43]/40 hover:text-[#061e43]"
              }`}
            >
              {cat.id === "aiml" && <Sparkles size={11} className={activeCategory === cat.id ? "text-cyan-300" : "text-[#2e5994]"} />}
              <span>{cat.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  activeCategory === cat.id ? "bg-white/20 text-white" : "bg-[#061e43]/5 text-[#061e43]"
                }`}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Smooth Hardware-Accelerated Snap Showcase */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex gap-6 overflow-x-auto pb-8 pt-2 scroll-smooth snap-x snap-mandatory custom-scrollbar"
          style={{ scrollbarWidth: "thin" }}
        >
          {filteredProjects.map((project, idx) => (
            <div
              key={project.title}
              className="snap-start shrink-0 w-[285px] sm:w-[380px] md:w-[440px] lg:w-[480px]"
            >
              <RollingCard index={idx} className="h-full">
                <ProjectCard project={project} />
              </RollingCard>
            </div>
          ))}
        </div>

        {/* Direct Action Link */}
        <div className="mt-8 pt-6 border-t border-[#061e43]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-[#061e43]/70">
          <span>ALL PROJECTS VERIFIED IN LIVE PRODUCTION & ARCHITECTURAL BENCHMARKS</span>
          <a
            href="#contact"
            className="font-bold text-[#061e43] hover:text-blue-600 transition-colors flex items-center gap-1.5"
          >
            Request technical case study documentation
            <Icon name="ArrowRight" className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

