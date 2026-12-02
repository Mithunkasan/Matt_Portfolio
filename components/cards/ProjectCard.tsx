"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Project } from "@/types/portfolio";
import { Icon } from "../common/Icon";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const bgImages: Record<string, string> = {
    "Matt Digital Marketing (DMM)": "/aiimg2.png",
    "Nanjil Varankal": "/img1.png",
    "Franchise Coach Landing Page": "/img2.png",
    "Koti Cleaning": "/img3.png",
    "Orange Surgical": "/img4.png",
    "IST Journal": "/img5.png",
    "VLSI Verilog Testbench System": "/VLSI_img.jpeg",
    "Brain Tumor AI Diagnostic System": "/braintum_img.jpeg",
    "AI Nutrient Calculator": "/AI_nutrient.jpeg",
    "Smart AI Backorder Prediction": "/smartback_pred.jpeg",
    "E-Commerce Fraud Transaction Identification": "/ecom_fraud.jpeg",
  };

  const initialImage =
    project.image && (project.image.startsWith("/") || project.image.startsWith("http"))
      ? project.image
      : bgImages[project.title] || bgImages[project.image] || "/img1.png";

  const [imgSrc, setImgSrc] = useState<string>(initialImage);

  const isContactLink = !project.website || project.website.startsWith("#");

  const handleCardClick = (e: React.MouseEvent) => {
    if (isContactLink) {
      e.preventDefault();
      const el = document.getElementById("contact");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        const briefInput = document.getElementById("brief") as HTMLTextAreaElement | null;
        if (briefInput) {
          briefInput.value = `I am interested in consulting regarding the project: ${project.title}. Please provide more details on implementation, architecture, and scope.`;
          briefInput.focus();
        }
      }
    }
  };

  return (
    <div className="w-full group flex flex-col h-full bg-white rounded-2xl border border-[#061e43]/12 p-3 sm:p-3.5 hover:border-[#061e43]/30 hover:shadow-xl transition-all duration-300">
      {/* Clickable Image Container */}
      <a
        href={isContactLink ? "#contact" : project.website}
        target={isContactLink ? "_self" : "_blank"}
        rel={isContactLink ? undefined : "noopener noreferrer"}
        onClick={handleCardClick}
        className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 border border-[#061e43]/15 block shadow-xs group-hover:shadow-md transition-all duration-300 cursor-pointer"
        aria-label={`View details for ${project.title}`}
      >
        {/* Project Screenshot / Visual */}
        <Image
          src={imgSrc}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          loading="lazy"
          onError={() => setImgSrc("/img1.png")}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Hover Translucent Gradient Tint */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#061e43]/75 via-[#061e43]/20 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300 z-10" />

        {/* Floating Launch / Inquire Button in Center */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 z-20">
          <div className="px-4 py-2 rounded-full bg-white text-[#061e43] shadow-xl flex items-center gap-2 font-sans font-bold text-xs transform group-hover:scale-105 transition-transform duration-300">
            <span>{isContactLink ? "Inquire Project" : "Visit Platform"}</span>
            <Icon name="ArrowUpRight" className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Category Pill Tag */}
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md border border-[#061e43]/15 text-[9.5px] text-[#061e43] font-sans font-bold uppercase tracking-wider px-2.5 py-1 rounded-full z-20 select-none shadow-xs">
          {project.category}
        </div>

        {/* Status Badge */}
        <div className="absolute top-3 right-3 bg-[#061e43]/85 backdrop-blur-md border border-white/20 text-[9px] text-emerald-300 font-sans font-bold uppercase tracking-wider px-2.5 py-1 rounded-full z-20 select-none shadow-xs flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {isContactLink ? "Model Live" : "Live"}
        </div>
      </a>

      {/* Card Details below image */}
      <div className="mt-3.5 flex flex-col justify-between flex-grow px-1">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <h3 className="text-sm sm:text-base font-bold text-[#061e43] group-hover:text-[#2e5994] transition-colors duration-200 line-clamp-1">
              {project.title}
            </h3>
            <span className="shrink-0 text-[9px] font-sans font-bold text-[#061e43]/70 uppercase tracking-wider bg-[#061e43]/5 px-2 py-0.5 rounded-md">
              {project.country || "Production"}
            </span>
          </div>

          <p className="text-xs text-[#061e43]/75 leading-relaxed font-medium line-clamp-2 mb-3">
            {project.description}
          </p>
        </div>

        {/* Technology Pills */}
        <div className="pt-2 border-t border-[#061e43]/10 flex flex-wrap gap-1.5 items-center">
          {project.technologies.slice(0, 4).map((tech, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded text-[9px] font-sans font-bold bg-[#061e43]/5 text-[#061e43]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="text-[9px] font-sans font-bold text-[#061e43]/60">
              +{project.technologies.length - 4} more
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

