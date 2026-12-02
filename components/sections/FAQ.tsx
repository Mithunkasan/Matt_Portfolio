"use client";

import React, { useState } from "react";
import { faqsData } from "@/data/portfolioData";
import { FadeIn, Stagger } from "../animations/FadeIn";
import { GlassCard } from "../cards/GlassCard";
import { Icon } from "../common/Icon";
import { motion, AnimatePresence } from "framer-motion";

export function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-24 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10"
    >
      <div className="max-w-4xl mx-auto px-6">
        {/* Header Block */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
          <FadeIn direction="up">
            <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight">
              Engineering Methodologies & Engagement
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="text-xs sm:text-sm text-[#061e43]/75 leading-relaxed font-normal">
              Have questions regarding timelines, code ownership, or architecture standards? Find key operational details below.
            </p>
          </FadeIn>
        </div>

        {/* FAQ List */}
        <Stagger className="space-y-3.5">
          {faqsData.map((faq, idx) => {
            const isOpen = activeIndex === idx;

            return (
              <FadeIn key={idx} direction="up">
                <GlassCard
                  hoverEffect="none"
                  className="overflow-hidden border-[#061e43]/15 bg-white/90 shadow-2xs"
                >
                  <button
                    onClick={() => toggleFAQ(idx)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-bold text-[#061e43] pr-4">
                      {faq.question}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#061e43]/5 flex items-center justify-center text-[#061e43] shrink-0 transition-transform duration-200">
                      <Icon
                        name={isOpen ? "ChevronUp" : "ChevronDown"}
                        className="w-4 h-4"
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-0 border-t border-[#061e43]/10 text-xs sm:text-sm text-[#061e43]/80 leading-relaxed font-medium">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </GlassCard>
              </FadeIn>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
