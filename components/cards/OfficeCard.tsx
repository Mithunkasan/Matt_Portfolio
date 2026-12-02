"use client";

import React from "react";
import { Office } from "@/types/portfolio";
import { GlassCard } from "./GlassCard";
import { Icon } from "../common/Icon";

interface OfficeCardProps {
  office: Office;
  index: number;
}

export function OfficeCard({ office, index }: OfficeCardProps) {
  const isHead = office.type === "Head Office";

  return (
    <GlassCard
      hoverEffect="lift"
      className={`h-full p-5 bg-white/90 border-[#061e43]/15 relative overflow-hidden flex flex-col justify-between ${
        isHead ? "ring-1 ring-[#061e43]/30 shadow-xs" : "shadow-2xs"
      }`}
    >
      {/* Subtle brand glow accent */}
      {isHead && (
        <div className="absolute top-0 right-0 w-20 h-20 bg-[#061e43]/10 blur-xl rounded-full -mr-6 -mt-6 pointer-events-none" />
      )}

      <div>
        <div className="flex items-center justify-between mb-3">
          <span
            className={`text-[9px] font-sans uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full ${
              isHead
                ? "bg-[#061e43] text-white"
                : "bg-[#061e43]/5 text-[#061e43] border border-[#061e43]/10"
            }`}
          >
            {office.type}
          </span>
          <div className="text-[#061e43]/60">
            <Icon name={office.type === "Campus Office" ? "Briefcase" : "MapPin"} className="w-4 h-4" />
          </div>
        </div>

        <h3 className="text-sm sm:text-base font-bold text-[#061e43] mb-1.5">
          {office.title}
        </h3>

        <div className="space-y-1 text-xs text-[#061e43]/75 font-medium leading-relaxed">
          {office.address.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#061e43]/10 space-y-1.5 text-xs font-sans">
        <div className="flex items-center gap-2 text-[#061e43]/80">
          <Icon name="Phone" className="w-3.5 h-3.5 text-[#061e43] shrink-0" />
          <a
            href={`tel:${office.phone.replace(/\s+/g, "")}`}
            className="hover:text-blue-600 font-semibold transition-colors"
          >
            {office.phone}
          </a>
        </div>
        {office.email && (
          <div className="flex items-center gap-2 text-[#061e43]/80">
            <Icon name="Mail" className="w-3.5 h-3.5 text-[#061e43] shrink-0" />
            <a
              href={`mailto:${office.email}`}
              className="hover:text-blue-600 font-semibold transition-colors break-all"
            >
              {office.email}
            </a>
          </div>
        )}
      </div>
    </GlassCard>
  );
}

