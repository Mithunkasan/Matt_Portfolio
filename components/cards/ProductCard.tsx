"use client";

import React from "react";
import Image from "next/image";
import { GlassCard } from "./GlassCard";
import { Icon } from "../common/Icon";

interface ProductCardProps {
  item: { title: string; url: string; description: string; backgroundImage?: string };
  index: number;
  type: "product" | "website";
}

export function ProductCard({ item, type }: ProductCardProps) {
  const isProduct = type === "product";

  return (
    <div className="h-full group">
      <GlassCard
        hoverEffect="lift"
        className="h-full p-6 bg-[#061e43] text-white border-white/10 flex flex-col justify-between relative overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
      >
        {item.backgroundImage && (
          <>
            {/* Background Image Container */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <Image
                src={item.backgroundImage}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                loading="lazy"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            {/* Overlay to ensure text readability */}
            <div className="absolute inset-0 bg-[#061e43]/88 group-hover:bg-[#061e43]/80 transition-colors duration-300 pointer-events-none" />
          </>
        )}

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div
              className={`p-2.5 rounded-xl transition-transform duration-300 group-hover:scale-110 ${
                isProduct
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                  : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
              }`}
            >
              <Icon name={isProduct ? "Terminal" : "Globe"} className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-300 bg-white/10 px-2.5 py-1 rounded-full border border-white/15">
              {isProduct ? "SaaS Application" : "Official Property"}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 group-hover:text-blue-200 transition-colors duration-200">
            {item.title}
          </h3>

          <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed font-normal">
            {item.description}
          </p>
        </div>

        <div className="relative z-10 mt-6 pt-4 border-t border-white/15 flex items-center justify-between">
          <span className="text-[11px] font-sans text-slate-300 truncate max-w-[170px]">
            {item.url.replace("https://", "").replace("www.", "")}
          </span>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-white text-[#061e43] hover:bg-slate-100 transition-all duration-200 shadow-xs cursor-pointer group-hover:scale-105 active:scale-95"
            aria-label={`Launch ${item.title}`}
          >
            Launch System
            <Icon name="ArrowRight" className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </GlassCard>
    </div>
  );
}

