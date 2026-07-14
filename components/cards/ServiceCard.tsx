"use client";

import React from "react";
import { Service } from "@/types/portfolio";
import { GlassCard } from "./GlassCard";
import { Icon } from "../common/Icon";
import { motion } from "framer-motion";

interface ServiceCardProps {
  service: Service;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 15,
        delay: index * 0.05
      }}
      className="group cursor-pointer"
    >
      <GlassCard
        hoverEffect="glow"
        className="h-full p-6 dark:bg-slate-900/40"
      >
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div>
            <div className="mb-4 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20 border border-blue-500/20 dark:border-cyan-500/30 flex items-center justify-center text-blue-600 dark:text-cyan-400 group-hover:scale-110 transition-transform duration-300">
              <Icon name={service.icon} className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors duration-300">
              {service.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {service.description}
            </p>
          </div>
          <div className="mt-4 flex items-center text-xs font-semibold text-blue-600 dark:text-cyan-400 opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
            Learn More
            <Icon name="ArrowRight" className="w-3.5 h-3.5 ml-1" />
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
