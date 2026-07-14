"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { FadeIn } from "../animations/FadeIn";

interface SectionLayoutProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  id: string;
  tag?: string;
  title?: string;
  description?: string;
  background?: "light" | "dark" | "default";
  className?: string;
}

export function SectionLayout({
  children,
  id,
  tag,
  title,
  description,
  background = "default",
  className,
  ...props
}: SectionLayoutProps) {
  const bgClasses = {
    light: "bg-slate-50 dark:bg-slate-900",
    dark: "bg-slate-900 text-white",
    default: "bg-background",
  };

  return (
    <section
      id={id}
      className={cn(
        "py-24 transition-colors duration-300 relative z-10 overflow-hidden",
        bgClasses[background],
        className
      )}
      {...props}
    >
      <div className="max-w-7xl mx-auto px-6">
        {(tag || title || description) && (
          <div className="text-center space-y-4 mb-16 max-w-2xl mx-auto">
            {tag && (
              <FadeIn direction="up">
                <span className="text-xs uppercase tracking-widest font-black text-blue-650 dark:text-cyan-400">
                  {tag}
                </span>
              </FadeIn>
            )}
            {title && (
              <FadeIn direction="up" delay={0.1}>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {title}
                </h2>
              </FadeIn>
            )}
            {description && (
              <FadeIn direction="up" delay={0.2}>
                <p className="text-sm text-slate-655 dark:text-slate-400">
                  {description}
                </p>
              </FadeIn>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
