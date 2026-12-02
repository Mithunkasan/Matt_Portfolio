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
    light: "bg-[#fafcfd]",
    dark: "bg-[#061e43] text-[#fafcfd]",
    default: "bg-[#fafcfd] text-[#061e43]",
  };

  return (
    <section
      id={id}
      className={cn(
        "py-24 transition-colors duration-300 relative z-10 overflow-hidden text-[#061e43]",
        bgClasses[background],
        className
      )}
      {...props}
    >
      <div className="max-w-7xl mx-auto px-6">
        {(tag || title || description) && (
          <div className="text-center space-y-3 mb-12 max-w-2xl mx-auto">
            {tag && (
              <FadeIn direction="up">
                <span className="inline-block text-[11px] uppercase tracking-wider font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                  {tag}
                </span>
              </FadeIn>
            )}
            {title && (
              <FadeIn direction="up" delay={0.1}>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#061e43] tracking-tight">
                  {title}
                </h2>
              </FadeIn>
            )}
            {description && (
              <FadeIn direction="up" delay={0.2}>
                <p className="text-xs sm:text-sm text-[#061e43]/75 leading-relaxed">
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
