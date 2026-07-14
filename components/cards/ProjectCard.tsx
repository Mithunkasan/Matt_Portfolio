"use client";

import React from "react";
import { Project } from "@/types/portfolio";
import { Icon } from "../common/Icon";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const bgImages: Record<string, string> = {
    "Nanjil Varankal": "/img1.png",
    "Franchise Coach Landing Page": "/img2.png",
    "Koti Cleaning": "/img3.png",
    "Orange Surgical": "/img4.png",
    "IST Journal": "/img5.png",
  };

  const bgImage = bgImages[project.title] || "/img1.png";

  return (
    <div className="w-[280px] sm:w-[380px] md:w-[450px] lg:w-[500px] shrink-0 group flex flex-col">
      
      {/* Clickable Image Container */}
      <a
        href={project.website}
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-full aspect-[1.5] rounded-3xl overflow-hidden bg-slate-900 border border-slate-800/80 block shadow-lg cursor-pointer"
      >
        {/* Project Image */}
        <img
          src={bgImage}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Hover translucent mask */}
        <div className="absolute inset-0 bg-slate-950/10 group-hover:bg-slate-950/60 transition-colors duration-500 z-10" />

        {/* Hover Center Arrow Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 z-20">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-slate-950/80 border border-slate-700/50 flex items-center justify-center text-white shadow-2xl backdrop-blur-sm transform group-hover:rotate-45 transition-transform duration-500">
            <Icon name="ArrowUpRight" className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
        </div>

        {/* Category Pill Tag (top-left) */}
        <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md border border-slate-800/50 text-[10px] text-slate-350 font-bold uppercase tracking-widest px-3 py-1.5 rounded-full z-20 select-none">
          {project.category}
        </div>
      </a>

      {/* Card Details below image */}
      <div className="mt-4 flex items-start justify-between px-2">
        <div className="space-y-1 max-w-[70%]">
          <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed font-medium line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Company Logo align right */}
        <div className="flex items-center gap-1.5 shrink-0 bg-slate-900/40 border border-slate-800/60 rounded-full px-3 py-1.5 text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-widest backdrop-blur-sm select-none">
          <span>For</span>
          <img src="/logo.png" alt="Matt Logo" className="h-4 object-contain brightness-95" />
        </div>
      </div>

    </div>
  );
}
