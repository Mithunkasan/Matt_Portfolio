"use client";

import React from "react";
import { FadeIn } from "../animations/FadeIn";
import { RollingCard } from "../animations/CardAnimations";
import { GlassCard } from "../cards/GlassCard";
import { Icon } from "../common/Icon";

export function WhyChooseUs() {
  const features = [
    { title: "Cross-Border Delivery", description: "Delivering production digital systems for enterprises across 5+ countries.", icon: "Globe" },
    { title: "Enterprise Grade", description: "Structured relational databases, scalable caching, and predictable throughput.", icon: "Briefcase" },
    { title: "Refined UI/UX", description: "Clean typography, fluid interactions, and high-conversion UX journeys.", icon: "Palette" },
    { title: "Dedicated SLA Support", description: "Proactive uptime monitoring, security patches, and direct developer communication.", icon: "Settings" },
    { title: "Security By Design", description: "Encrypted APIs, JWT auth tokens, input sanitation, and strict OWASP protocols.", icon: "Shield" },
    { title: "Scalable Architecture", description: "Architected for vertical and horizontal scaling under heavy traffic spikes.", icon: "Cpu" },
    { title: "Fast Agile Sprints", description: "Rapid 2-week iterations ensuring continuous delivery and measurable milestones.", icon: "Zap" },
    { title: "Modern Stacks", description: "Engineered using Next.js App Router, TypeScript, PostgreSQL, and AWS.", icon: "Sparkles" },
    { title: "Senior Engineers", description: "Experienced architects writing maintainable, strictly typed, test-backed code.", icon: "Users" },
    { title: "Radical Transparency", description: "Detailed roadmap visibility and weekly demo previews throughout development.", icon: "Link2" }
  ];

  return (
    <section
      id="why-us"
      className="py-24 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Block */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-12">
          <FadeIn direction="up">
            <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight">
              Software Crafted with Absolute Integrity
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="text-xs sm:text-sm text-[#061e43]/75 leading-relaxed font-normal max-w-2xl mx-auto">
              Our engineering culture blends modern design aesthetics, sound computer science principles, and lasting partnerships.
            </p>
          </FadeIn>
        </div>

        {/* Feature Grid — Rolling & Rotating Card Entrance */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
          {features.map((feature, idx) => (
            <RollingCard key={idx} index={idx} className="h-full">
              <GlassCard
                glow
                glowColor="default"
                hoverEffect="lift"
                className="p-5 h-full border-[#061e43]/15 bg-white/85 shadow-2xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="mb-3.5 w-10 h-10 rounded-xl bg-[#061e43]/5 text-[#061e43] border border-[#061e43]/10 flex items-center justify-center">
                    <Icon name={feature.icon} className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-[#061e43] mb-1.5">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-[#061e43]/75 leading-relaxed font-medium">
                    {feature.description}
                  </p>
                </div>
              </GlassCard>
            </RollingCard>
          ))}
        </div>
      </div>
    </section>
  );
}
