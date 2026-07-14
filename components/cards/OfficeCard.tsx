"use client";

import React from "react";
import { Office } from "@/types/portfolio";
import { GlassCard } from "./GlassCard";
import { Icon } from "../common/Icon";
import { motion } from "framer-motion";

interface OfficeCardProps {
  office: Office;
  index: number;
}

export function OfficeCard({ office, index }: OfficeCardProps) {
  const isHead = office.type === "Head Office";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ type: "spring", stiffness: 100, damping: 15, delay: index * 0.05 }}
      className="h-full"
    >
      <GlassCard
        hoverEffect="lift"
        className={`h-full p-6 dark:bg-slate-900/40 border-slate-200/50 dark:border-slate-800/50 relative overflow-hidden flex flex-col justify-between ${
          isHead ? "ring-1 ring-blue-500/30 dark:ring-cyan-500/30 shadow-[0_8px_30px_rgb(0,0,0,0.12)]" : ""
        }`}
      >
        {/* Glow corner for head office */}
        {isHead && (
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 dark:bg-cyan-500/15 blur-2xl rounded-full -mr-8 -mt-8" />
        )}

        <div>
          <div className="flex items-center justify-between mb-4">
            <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded ${
              isHead
                ? "bg-blue-600 dark:bg-cyan-500/10 text-white dark:text-cyan-400 border border-transparent dark:border-cyan-500/20"
                : "bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-400"
            }`}>
              {office.type}
            </span>
            <div className="text-slate-400 dark:text-slate-600">
              <Icon name={office.type === "Campus Office" ? "Briefcase" : "MapPin"} className="w-5 h-5" />
            </div>
          </div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-3">
            {office.title}
          </h3>

          <div className="space-y-1.5 text-sm text-slate-600 dark:text-slate-450">
            {office.address.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-200/50 dark:border-slate-800/50 space-y-2 text-sm">
          <div className="flex items-center gap-2 text-slate-650 dark:text-slate-400">
            <Icon name="Phone" className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0" />
            <a href={`tel:${office.phone.replace(/\s+/g, "")}`} className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
              {office.phone}
            </a>
          </div>
          {office.email && (
            <div className="flex items-center gap-2 text-slate-650 dark:text-slate-400">
              <Icon name="Mail" className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0" />
              <a href={`mailto:${office.email}`} className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors break-all">
                {office.email}
              </a>
            </div>
          )}
        </div>
      </GlassCard>
    </motion.div>
  );
}
