"use client";

import React from "react";
import { FadeIn, Stagger } from "../animations/FadeIn";
import { GlassCard } from "../cards/GlassCard";
import { Icon } from "../common/Icon";

export function WhyChooseUs() {
  const features = [
    { title: "Global Clients", description: "Successfully delivering digital systems for businesses across 5+ countries.", icon: "Globe" },
    { title: "Enterprise Quality", description: "High-grade performance, structured databases, and premium scalability.", icon: "Briefcase" },
    { title: "Modern UI/UX", description: "Vibrant custom layouts, smooth scrolling, and stunning design aesthetics.", icon: "Palette" },
    { title: "Dedicated Support", description: "Reliable post-deployment maintenance, API patches, and updates.", icon: "Settings" },
    { title: "Secure Development", description: "Encrypted APIs, JWT auth tokens, and strict OWASP guidelines.", icon: "Shield" },
    { title: "Scalable Architecture", description: "Engineered to accommodate rapid database expansion and traffic spikes.", icon: "Cpu" },
    { title: "Fast Delivery", description: "Agile sprints ensuring on-time project deployment and review.", icon: "Zap" },
    { title: "Latest Technologies", description: "Built using Next.js App Router, TypeScript, PostgreSQL, and AWS.", icon: "Sparkles" },
    { title: "Experienced Team", description: "Seasoned developers writing production-ready code with clean typing.", icon: "Users" },
    { title: "Transparent Process", description: "Interactive timelines keeping you aligned at each development milestone.", icon: "Link2" }
  ];

  return (
    <section
      id="why-us"
      className="py-24 bg-background border-b border-slate-200 dark:border-slate-800/60 transition-colors duration-300 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="text-center space-y-4 mb-16">
          <FadeIn direction="up">
            <span className="text-xs uppercase tracking-widest font-black text-blue-650 dark:text-cyan-400">
              Why Choose Us
            </span>
          </FadeIn>
          <FadeIn direction="up" delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Engineering with Absolute Integrity
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="text-sm text-slate-650 dark:text-slate-400 max-w-xl mx-auto">
              Our engineering culture blends modern development models, premium aesthetics, and long-term business partnerships.
            </p>
          </FadeIn>
        </div>

        {/* Feature Grid */}
        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {features.map((feature, idx) => (
            <FadeIn key={idx} direction="up" className="h-full">
              <GlassCard
                glow
                glowColor="cyan"
                hoverEffect="lift"
                className="p-6 h-full border-slate-200/50 dark:border-slate-800/50 dark:bg-slate-900/20 flex flex-col justify-between"
              >
                <div>
                  <div className="mb-4 w-10 h-10 rounded-lg bg-blue-500/10 text-blue-600 dark:text-cyan-400 border border-blue-500/20 dark:border-cyan-500/20 flex items-center justify-center">
                    <Icon name={feature.icon} className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </GlassCard>
            </FadeIn>
          ))}
        </Stagger>

      </div>
    </section>
  );
}
