"use client";

import React from "react";
import { GlassCard } from "./GlassCard";
import { Icon } from "../common/Icon";

interface ProductCardProps {
  item: { title: string; url: string; description: string; backgroundImage?: string };
  index: number;
  type: "product" | "website";
}

export function ProductCard({ item, index, type }: ProductCardProps) {
  const isProduct = type === "product";

  return (
    <div className="h-full">
      <GlassCard
        hoverEffect="lift"
        className="h-full p-6 bg-slate-900/20 dark:bg-slate-900/40 border-slate-200/50 dark:border-slate-800/50 flex flex-col justify-between group relative overflow-hidden shadow-md"
      >
        {item.backgroundImage && (
          <>
            {/* Background Image Container */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 pointer-events-none"
              style={{ backgroundImage: `url(${item.backgroundImage})` }}
            />
            {/* Overlay to ensure text readability */}
            <div className="absolute inset-0 bg-slate-950/85 group-hover:bg-slate-950/80 transition-colors duration-300 pointer-events-none" />
          </>
        )}

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-2.5 rounded-lg transition-transform duration-300 group-hover:scale-110 ${
              isProduct
                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                : "bg-blue-500/10 text-blue-600 dark:text-cyan-400 border border-blue-500/20"
            }`}>
              <Icon name={isProduct ? "Terminal" : "Globe"} className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550">
              {isProduct ? "Internal Application" : "Official Website"}
            </span>
          </div>

          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
            {item.title}
          </h3>

          <p className="text-sm text-slate-400 leading-relaxed font-medium">
            {item.description}
          </p>
        </div>

        <div className="relative z-10 mt-6 pt-4 border-t border-slate-850 flex items-center justify-between">
          <span className="text-[11px] font-mono text-slate-500 truncate max-w-[170px]">
            {item.url.replace("https://", "").replace("www.", "")}
          </span>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
              isProduct
                ? "bg-emerald-600 hover:bg-emerald-700 text-white dark:bg-emerald-500/10 dark:hover:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/20"
                : "bg-blue-650 hover:bg-blue-700 text-white dark:bg-cyan-500/10 dark:hover:bg-cyan-500/20 dark:text-cyan-400 dark:border-cyan-500/20"
            } transition-all duration-300 cursor-pointer`}
          >
            Launch
            <Icon name="ArrowRight" className="w-3 h-3 ml-0.5 transform group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </GlassCard>
    </div>
  );
}
