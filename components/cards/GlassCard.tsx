"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface GlassCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAnimationStart" | "onDrag" | "onDragStart" | "onDragEnd"> {
  children: React.ReactNode;
  glow?: boolean;
  glowColor?: "blue" | "cyan" | "emerald" | "default";
  hoverEffect?: "lift" | "glow" | "none";
  className?: string;
  animate?: boolean;
}

export function GlassCard({
  children,
  glow = false,
  glowColor = "default",
  hoverEffect = "lift",
  className,
  animate = true,
  ...props
}: GlassCardProps) {
  const glowColors = {
    blue: "after:bg-blue-500/10 dark:after:bg-blue-500/20",
    cyan: "after:bg-cyan-500/10 dark:after:bg-cyan-500/20",
    emerald: "after:bg-emerald-500/10 dark:after:bg-emerald-500/20",
    default: "after:bg-blue-600/10 dark:after:bg-cyan-500/10",
  };

  const cardClasses = cn(
    "relative overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl shadow-xl dark:shadow-2xl/40 transition-all duration-300",
    glow && [
      "after:absolute after:inset-0 after:-z-10 after:opacity-0 hover:after:opacity-100 after:transition-opacity after:duration-500 after:blur-3xl",
      glowColors[glowColor]
    ],
    hoverEffect === "lift" && "hover:-translate-y-1.5 hover:shadow-2xl hover:border-slate-300 dark:hover:border-slate-700",
    hoverEffect === "glow" && "hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]",
    className
  );

  if (animate) {
    return (
      <motion.div
        whileHover={hoverEffect === "lift" ? { y: -6 } : {}}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={cardClasses}
        {...props}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-slate-200/10 dark:to-slate-800/10 pointer-events-none" />
        {children}
      </motion.div>
    );
  }

  return (
    <div className={cardClasses} {...props}>
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-slate-200/10 dark:to-slate-800/10 pointer-events-none" />
      {children}
    </div>
  );
}
