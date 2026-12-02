"use client";

import React, { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { testimonialsData } from "@/data/portfolioData";
import { FadeIn } from "../animations/FadeIn";
import { GlassCard } from "../cards/GlassCard";
import { Icon } from "../common/Icon";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    skipSnaps: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  // Gentle autoplay with pause on hover
  useEffect(() => {
    if (!emblaApi || isHovered) return;
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [emblaApi, isHovered]);

  return (
    <section
      id="testimonials"
      className="py-14 sm:py-18 lg:py-20 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="space-y-3 max-w-2xl">
            <FadeIn direction="up">
              <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight">
                Trusted by Partners Across Continents
              </h2>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <p className="text-xs sm:text-sm text-[#061e43]/75 leading-relaxed font-normal">
                Hear directly from the technology leaders and founders who rely on Matt Engineering Solutions for production development.
              </p>
            </FadeIn>
          </div>

          {/* Navigation Buttons */}
          <FadeIn direction="left" className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={scrollPrev}
              className="p-3 rounded-full border border-[#061e43]/20 bg-white text-[#061e43] hover:bg-[#061e43] hover:text-white transition-all shadow-xs cursor-pointer focus:outline-none active:scale-95"
              aria-label="Previous testimonial"
            >
              <Icon name="ArrowRight" className="w-4 h-4 rotate-180" />
            </button>
            <button
              onClick={scrollNext}
              className="p-3 rounded-full border border-[#061e43]/20 bg-white text-[#061e43] hover:bg-[#061e43] hover:text-white transition-all shadow-xs cursor-pointer focus:outline-none active:scale-95"
              aria-label="Next testimonial"
            >
              <Icon name="ArrowRight" className="w-4 h-4" />
            </button>
          </FadeIn>
        </div>

        {/* Carousel Viewport - Clean responsive multi-column layout with zero content clipping */}
        <div
          className="overflow-hidden cursor-grab active:cursor-grabbing -mx-3"
          ref={emblaRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="flex">
            {testimonialsData.map((test, idx) => (
              <div
                key={idx}
                className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333333%] min-w-0 px-3"
              >
                <GlassCard
                  glow
                  glowColor="default"
                  className="p-6 sm:p-7 h-full bg-white/95 border-[#061e43]/15 shadow-xs hover:shadow-md relative flex flex-col justify-between"
                >
                  <div>
                    {/* 5-Star Rating & Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex gap-1 text-amber-500">
                        {Array.from({ length: test.rating }).map((_, i) => (
                          <span key={i} className="text-base">★</span>
                        ))}
                      </div>
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider bg-[#061e43]/5 px-2.5 py-0.5 rounded-full text-[#061e43]/70 border border-[#061e43]/10">
                        Verified
                      </span>
                    </div>

                    <p className="text-sm sm:text-[15px] text-[#061e43] leading-relaxed font-medium">
                      &ldquo;{test.content}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#061e43]/10 flex justify-between items-center gap-2">
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-[#061e43] truncate">
                        {test.name}
                      </h4>
                      <p className="text-xs text-[#061e43]/70 mt-0.5 font-medium truncate">
                        {test.role}, <span className="font-semibold">{test.company}</span>
                      </p>
                    </div>

                    {/* Country tag */}
                    <span className="shrink-0 text-[10px] font-sans font-bold uppercase tracking-wider bg-[#061e43]/5 px-2.5 py-1 rounded-full text-[#061e43] border border-[#061e43]/10 flex items-center gap-1.5">
                      <Icon name="MapPin" className="w-3 h-3 text-[#2e5994]" />
                      {test.country}
                    </span>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Pagination & Indicator */}
        <div className="flex items-center justify-between mt-8 pt-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-sans text-[#061e43]/70 font-semibold">
              {String(selectedIndex + 1).padStart(2, "0")} / {String(testimonialsData.length).padStart(2, "0")}
            </span>
            <span className="text-[#061e43]/30 text-xs">·</span>
            <span className="text-xs font-sans text-[#061e43]/60 hidden sm:inline">
              Verified International Client Reviews
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {testimonialsData.map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollTo(idx)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-200 cursor-pointer",
                  selectedIndex === idx
                    ? "w-6 bg-[#061e43]"
                    : "w-2 bg-[#061e43]/20 hover:bg-[#061e43]/40"
                )}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

