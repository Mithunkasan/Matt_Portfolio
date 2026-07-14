"use client";

import React, { useState } from "react";
import { techStackData } from "@/data/portfolioData";
import { FadeIn } from "../animations/FadeIn";
import { Icon } from "../common/Icon";
import { GlassCard } from "../cards/GlassCard";
import { motion, AnimatePresence } from "framer-motion";

type StackCategory = "frontend" | "backend" | "databases" | "cloud" | "tools";

export function TechStack() {
  const [activeTab, setActiveTab] = useState<StackCategory>("frontend");

  const categories: { label: string; id: StackCategory; icon: string }[] = [
    { label: "Frontend", id: "frontend", icon: "Globe" },
    { label: "Backend", id: "backend", icon: "Cpu" },
    { label: "Databases", id: "databases", icon: "Database" },
    { label: "Cloud Platforms", id: "cloud", icon: "Cloud" },
    { label: "Tools & DevOps", id: "tools", icon: "Settings" }
  ];

  const activeStack = techStackData[activeTab];

  // Map icon names to custom icons or general representations
  const getIconWrapper = (name: string) => {
    switch (name) {
      case "Next.js":
        return <span className="font-extrabold text-base tracking-tighter">N</span>;
      case "React":
        return <Icon name="Cpu" className="w-5 h-5 animate-spin" />;
      case "TypeScript":
        return <span className="font-mono text-sm font-bold">TS</span>;
      case "Tailwind CSS":
        return <Icon name="Palette" className="w-5 h-5" />;
      default:
        return <Icon name="Terminal" className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="tech"
      className="py-24 bg-background border-b border-slate-200 dark:border-slate-800/60 transition-colors duration-300 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="text-center space-y-4 mb-12">
          <FadeIn direction="up">
            <span className="text-xs uppercase tracking-widest font-black text-blue-650 dark:text-cyan-400">
              Technology Stack
            </span>
          </FadeIn>
          <FadeIn direction="up" delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Modern & Scalable Toolkits
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="text-sm text-slate-650 dark:text-slate-400 max-w-xl mx-auto">
              We leverage production-ready languages, framework ecosystems, robust database layers, and cloud infrastructure models.
            </p>
          </FadeIn>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`relative px-5 py-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-2 cursor-pointer focus:outline-none ${
                activeTab === cat.id
                  ? "text-white"
                  : "bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-455"
              }`}
            >
              {activeTab === cat.id && (
                <motion.span
                  layoutId="activeTechTab"
                  className="absolute inset-0 bg-blue-600 dark:bg-cyan-505 bg-gradient-to-r dark:from-cyan-500 dark:to-blue-655 rounded-full -z-10 shadow-lg shadow-blue-500/20 dark:shadow-cyan-500/10"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
              <Icon name={cat.icon} className="w-3.5 h-3.5" />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid Display with AnimatePresence */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {activeStack.map((tech, idx) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 15 }}
                  transition={{ duration: 0.25, delay: idx * 0.05 }}
                >
                  <GlassCard
                    glow
                    glowColor="cyan"
                    hoverEffect="glow"
                    className="p-6 text-center border-slate-200/50 dark:border-slate-800/50 dark:bg-slate-900/20 flex flex-col items-center gap-4 cursor-default"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20 border border-blue-500/20 dark:border-cyan-500/30 flex items-center justify-center text-blue-600 dark:text-cyan-400">
                      {getIconWrapper(tech.name)}
                    </div>
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {tech.name}
                    </span>
                  </GlassCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
