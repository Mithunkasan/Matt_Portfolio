"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glow?: boolean;
  glowColor?: "blue" | "cyan" | "emerald" | "default";
  hoverEffect?: "lift" | "glow" | "none";
  className?: string;
}

export function GlassCard({
  children,
  glow = false,
  glowColor = "default",
  hoverEffect = "lift",
  className,
  ...props
}: GlassCardProps) {
  const glowColors = {
    blue: "after:bg-blue-500/10",
    cyan: "after:bg-[#061e43]/10",
    emerald: "after:bg-emerald-500/10",
    default: "after:bg-[#061e43]/10",
  };

  const cardClasses = cn(
    "relative overflow-hidden rounded-2xl border border-[#061e43]/10 bg-white/80 backdrop-blur-md shadow-xs",
    "transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
    glow && [
      "after:absolute after:inset-0 after:-z-10 after:opacity-0 hover:after:opacity-100 after:transition-opacity after:duration-500 after:blur-2xl",
      glowColors[glowColor]
    ],
    hoverEffect === "lift" && "hover:-translate-y-1 hover:shadow-lg hover:border-[#061e43]/25 will-change-transform",
    hoverEffect === "glow" && "hover:border-[#061e43]/30 hover:shadow-[0_0_25px_rgba(6,30,67,0.08)]",
    className
  );

  return (
    <div className={cardClasses} {...props}>
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-[#061e43]/[0.02] pointer-events-none" />
      {children}
    </div>
  );
}
