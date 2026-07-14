"use client";

import React, { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { testimonialsData } from "@/data/portfolioData";
import { FadeIn } from "../animations/FadeIn";
import { GlassCard } from "../cards/GlassCard";
import { Icon } from "../common/Icon";

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center", skipSnaps: false });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section
      id="testimonials"
      className="py-24 bg-background border-b border-slate-200 dark:border-slate-800/60 transition-colors duration-300 relative z-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <FadeIn direction="up">
              <span className="text-xs uppercase tracking-widest font-black text-blue-650 dark:text-cyan-400">
                Endorsements
              </span>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                What Our Clients Say
              </h2>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <p className="text-sm text-slate-655 dark:text-slate-400 max-w-lg">
                Delivering software that transforms business operations globally. Hear reviews directly from our active international partners.
              </p>
            </FadeIn>
          </div>

          {/* Navigation Buttons */}
          <FadeIn direction="left" className="flex items-center gap-2">
            <button
              onClick={scrollPrev}
              className="p-2.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-950 dark:text-white hover:bg-slate-105 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer focus:outline-none"
              aria-label="Previous slide"
            >
              <Icon name="Globe" className="w-4 h-4 rotate-180" />
            </button>
            <button
              onClick={scrollNext}
              className="p-2.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-955 dark:text-white hover:bg-slate-105 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer focus:outline-none"
              aria-label="Next slide"
            >
              <Icon name="ArrowRight" className="w-4 h-4" />
            </button>
          </FadeIn>
        </div>

        {/* Embla Carousel Viewport */}
        <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
          <div className="flex gap-6">
            {testimonialsData.map((test, idx) => (
              <div key={idx} className="flex-none w-full sm:w-[500px] md:w-[600px] p-2">
                <GlassCard
                  glow
                  glowColor="cyan"
                  className="p-8 h-full bg-slate-50/50 dark:bg-slate-900/20 border-slate-200/50 dark:border-slate-800/40 relative flex flex-col justify-between"
                >
                  <div>
                    {/* Stars */}
                    <div className="flex gap-1.5 text-amber-500 mb-6">
                      {Array.from({ length: test.rating }).map((_, i) => (
                        <Icon key={i} name="Sparkles" className="w-4 h-4 fill-amber-500" />
                      ))}
                    </div>

                    <p className="text-base text-slate-700 dark:text-slate-200 italic leading-relaxed">
                      &ldquo;{test.content}&rdquo;
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-200/50 dark:border-slate-800/50 flex justify-between items-center">
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                        {test.name}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-450 mt-0.5">
                        {test.role}, <span className="font-semibold">{test.company}</span>
                      </p>
                    </div>

                    {/* Country tag */}
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-800/50 flex items-center gap-1">
                      <Icon name="MapPin" className="w-2.5 h-2.5 text-blue-600 dark:text-cyan-400" />
                      {test.country}
                    </span>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
