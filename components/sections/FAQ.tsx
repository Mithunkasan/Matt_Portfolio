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
      className="py-24 bg-slate-50 dark:bg-slate-950 border-b border-slate-200/50 dark:border-slate-900 transition-colors duration-300 relative z-10"
    >
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="text-center space-y-4 mb-16">
          <FadeIn direction="up">
            <span className="text-xs uppercase tracking-widest font-black text-blue-650 dark:text-cyan-400">
              Information Desk
            </span>
          </FadeIn>
          <FadeIn direction="up" delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Frequently Asked Questions
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="text-sm text-slate-650 dark:text-slate-400 max-w-lg mx-auto">
              Got questions about our services, methodologies, or capabilities? Find key details here.
            </p>
          </FadeIn>
        </div>

        {/* FAQ List */}
        <Stagger className="space-y-4">
          {faqsData.map((faq, idx) => {
            const isOpen = activeIndex === idx;

            return (
              <FadeIn key={idx} direction="up">
                <GlassCard
                  hoverEffect="none"
                  className="overflow-hidden border-slate-205 dark:border-slate-800 dark:bg-slate-900/20"
                >
                  <button
                    onClick={() => toggleFAQ(idx)}
                    className="w-full flex items-center justify-between p-6 text-left cursor-pointer focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 pr-4">
                      {faq.question}
                    </span>
                    <div className="text-slate-400 dark:text-slate-600 transition-transform duration-300">
                      <Icon
                        name={isOpen ? "ChevronUp" : "ChevronDown"}
                        className="w-5 h-5"
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 pt-0 border-t border-slate-100/50 dark:border-slate-800/40 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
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
