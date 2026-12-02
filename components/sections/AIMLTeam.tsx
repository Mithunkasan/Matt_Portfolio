"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FadeIn } from "../animations/FadeIn";
import { AccordionRevealCard } from "../animations/CardAnimations";
import {
  BrainCircuit,
  Cpu,
  Activity,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Maximize2,
  X,
  ChevronDown,
} from "lucide-react";

export interface AIMLProjectItem {
  id: string;
  title: string;
  badge: string;
  category?: string;
  image: string;
  tagline: string;
  description: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  technologies: string[];
  status?: string;
}

export const aimlProjects: AIMLProjectItem[] = [
  {
    id: "vlsi-verilog",
    title: "VLSI Verilog Testbench System",
    badge: "EDA Verification",
    image: "/VLSI_img.jpeg",
    tagline: "Automated Testbench Synthesis & RTL Assertion Coverage",
    description:
      "An intelligent hardware verification pipeline that automates Verilog testbench generation, simulation stimulus synthesis, and coverage closure. Dramatically accelerates digital circuit verification cycles by finding corner-case bugs early.",
    metrics: [
      { label: "Verification Speed", value: "+40%" },
      { label: "Coverage Closure", value: "99.1%" },
    ],
    deliverables: [
      "Automated Verilog stimulus generation",
      "Assertion-based coverage analytics & reporting",
      "Corner-case anomaly and race condition detection",
      "Integrated EDA simulator compatibility (ModelSim, Questa)",
    ],
    technologies: ["Verilog", "Python", "Deep Learning", "EDA Tooling", "FPGA"],
  },
  {
    id: "brain-tumor-ai",
    title: "Brain Tumor AI Diagnostic System",
    badge: "Biomedical AI · Medical Vision",
    category: "Medical AI",
    image: "/braintum_img.jpeg",
    tagline: "Deep Learning-Powered MRI Lesion Segmentation & Diagnosis",
    description:
      "A clinical-grade biomedical computer vision system utilizing deep convolutional neural networks (CNNs) for multi-sequence MRI segmentation, tumor boundary delineation, and glioma/meningioma classification to aid radiologists.",
    metrics: [
      { label: "Segmentation Dice", value: "0.93" },
      { label: "Classification AUC", value: "98.4%" },
    ],
    deliverables: [
      "Sub-pixel precision tumor boundary contouring",
      "Multi-class lesion classification (Glioma, Meningioma, Pituitary)",
      "Multi-sequence MRI preprocessing (T1, T1c, T2, FLAIR)",
      "Sub-second inference for radiological decision support",
    ],
    technologies: ["PyTorch", "CNN", "ResNet", "MRI Segmentation", "FastAPI"],
    status: "Clinical Grade",
  },
  {
    id: "ai-nutrient-calculator",
    title: "AI Nutrient Calculator",
    badge: "Computer Vision · Dietary Intelligence",
    category: "HealthTech AI",
    image: "/AI_nutrient.jpeg",
    tagline: "Visual Food Recognition & Real-Time Macro/Micronutrient Estimation",
    description:
      "An intelligent dietary vision engine that detects complex multi-item dishes from smartphone and web photos, estimates volumetric portion sizes, and computes instant macronutrient and caloric breakdowns with scientific precision.",
    metrics: [
      { label: "Food Recognition", value: "96.8%" },
      { label: "Inference Latency", value: "< 120ms" },
    ],
    deliverables: [
      "Real-time multi-item food boundary detection",
      "Depth-aware portion volume estimation",
      "Instant macronutrient breakdown (Calories, Protein, Carbs, Fats)",
      "USDA and international food database cross-referencing",
    ],
    technologies: ["Computer Vision", "YOLOv8", "TensorFlow", "FastAPI", "React"],
    status: "Deployed",
  },
  {
    id: "smart-backorder-prediction",
    title: "Smart AI Backorder Prediction",
    badge: "Predictive Analytics · Supply Chain",
    category: "Supply Chain ML",
    image: "/smartback_pred.jpeg",
    tagline: "Machine Learning-Driven Stockout & Lead Time Forecasting",
    description:
      "An enterprise-scale inventory intelligence engine that models supplier lead times, shipping transit delays, seasonal surges, and demand variability to predict supply chain backorders 14 to 30 days ahead.",
    metrics: [
      { label: "Advance Warning", value: "14-30 Days" },
      { label: "Stockout Reduction", value: "35%" },
    ],
    deliverables: [
      "Early warning alerts for high-risk stockout SKUs",
      "Gradient-boosted time-series inventory modeling",
      "Transit bottleneck and supplier delay correlation",
      "Automated replenishment prioritization scoring",
    ],
    technologies: ["Python", "XGBoost", "LightGBM", "Scikit-Learn", "Time Series"],
    status: "Enterprise Scale",
  },
  {
    id: "ecommerce-fraud-detection",
    title: "E-Commerce Fraud Transaction Identification",
    badge: "FinTech Security · Anomaly Detection",
    category: "FinTech Security",
    image: "/ecom_fraud.jpeg",
    tagline: "Real-Time Payment Behavior & Anomaly Detection Pipeline",
    description:
      "A high-throughput fraud prevention architecture combining graph analysis and unsupervised autoencoders to intercept fraudulent checkout transactions and account takeovers in real time with virtually zero false declines.",
    metrics: [
      { label: "Inference Latency", value: "< 45ms" },
      { label: "Precision Rate", value: "99.4%" },
    ],
    deliverables: [
      "Real-time payment streaming evaluation with Kafka",
      "Graph-based fraud syndicate and entity clustering",
      "Unsupervised anomaly detection with autoencoders",
      "Explainable AI risk scoring for compliance auditors",
    ],
    technologies: ["Python", "Isolation Forest", "Autoencoders", "Graph ML", "Kafka"],
    status: "Production High-Load",
  },
];

export function AIMLTeam() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; title: string } | null>(null);
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});

  const toggleCapabilities = (id: string) => {
    setExpandedProjects((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleInquireProject = (projectTitle: string) => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      const briefInput = document.getElementById("brief") as HTMLTextAreaElement | null;
      if (briefInput) {
        briefInput.value = `I am interested in the AI/ML Team's system: "${projectTitle}". Please share technical architecture specifications, model benchmarks, and deployment options.`;
        briefInput.focus();
      }
    }
  };

  return (
    <section
      id="ai-ml-team"
      className="py-16 sm:py-20 lg:py-24 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10 overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-blue-500/[0.04] blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 -right-32 w-96 h-96 bg-indigo-500/[0.04] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* ========================================================================= */}
        {/* SECTION HEADER                                                            */}
        {/* ========================================================================= */}
        <div className="text-center space-y-3.5 max-w-3xl mx-auto mb-14 sm:mb-16">
          <FadeIn direction="up">
            <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight">
              AI & Machine Learning Team Deployments
            </h2>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <p className="text-sm sm:text-base text-[#061e43]/75 leading-relaxed font-medium">
              Engineered and validated by our dedicated AI & Machine Learning team. From hardware EDA
              verification and biomedical computer vision to real-time supply chain forecasting and fraud
              prevention.
            </p>
          </FadeIn>
        </div>

        {/* ========================================================================= */}
        {/* PROJECT CARDS GRID (CARD FORMAT)                                          */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {aimlProjects.map((project, idx) => {
            const isExpanded = !!expandedProjects[project.id];
            return (
              <AccordionRevealCard key={project.id} index={idx} className="h-full">
                <div className="group bg-white rounded-2xl border border-[#061e43]/12 hover:border-[#061e43]/30 hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden">
                  {/* Visual Image Card Header */}
                  <div className="relative w-full aspect-[16/9] overflow-hidden bg-slate-100 border-b border-[#061e43]/10">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      loading="lazy"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061e43]/85 via-[#061e43]/30 to-transparent opacity-65 group-hover:opacity-85 transition-opacity duration-300" />

                    {/* Floating Expand Visual Button */}
                    <button
                      type="button"
                      onClick={() => setSelectedImage({ src: project.image, title: project.title })}
                      className="absolute bottom-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#061e43] shadow-md flex items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                      aria-label={`View enlarged visual of ${project.title}`}
                      title="Enlarge Image"
                    >
                      <Maximize2 size={13} />
                    </button>

                    {/* Metrics Pills on Hover Overlay */}
                    <div className="absolute bottom-2.5 left-2.5 z-10 flex flex-wrap gap-1.5 max-w-[calc(100%-48px)]">
                      {project.metrics.map((m, i) => (
                        <div
                          key={i}
                          className="bg-[#061e43]/90 backdrop-blur-md border border-white/15 px-2 py-0.5 rounded-md text-[9.5px] font-sans text-white flex items-center"
                        >
                          <span className="text-white/60 mr-1">{m.label}:</span>
                          <span className="font-bold text-cyan-300">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-4 sm:p-5 flex flex-col justify-between flex-grow">
                    <div>
                      {/* Badge & Title */}
                      <div className="mb-2">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-[10px] font-sans font-bold text-[#2e5994] uppercase tracking-wider block">
                            {project.badge}
                          </span>
                          {project.status && (
                            <span className="text-[9px] font-sans font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 shrink-0">
                              {project.status}
                            </span>
                          )}
                        </div>
                        <h3 className="text-base font-bold text-[#061e43] group-hover:text-[#2e5994] transition-colors duration-200 line-clamp-1">
                          {project.title}
                        </h3>
                        <p className="text-[11px] font-medium text-[#061e43]/60 italic mt-0.5 line-clamp-1">
                          {project.tagline}
                        </p>
                      </div>

                      {/* Concise Description */}
                      <p className="text-xs text-[#061e43]/75 leading-relaxed font-medium line-clamp-2 mb-3">
                        {project.description}
                      </p>

                      {/* Compact Capabilities with Accordion Toggle */}
                      <div className="mb-3.5 bg-slate-50/70 rounded-xl p-2.5 border border-[#061e43]/8">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[9.5px] font-sans uppercase tracking-wider text-[#061e43]/60 font-bold">
                            Key Capabilities
                          </span>
                          {project.deliverables.length > 2 && (
                            <button
                              type="button"
                              onClick={() => toggleCapabilities(project.id)}
                              className="text-[10px] font-sans font-semibold text-[#2e5994] hover:text-[#061e43] cursor-pointer flex items-center gap-0.5 transition-colors"
                              aria-expanded={isExpanded}
                            >
                              <span>{isExpanded ? "Show less" : `+${project.deliverables.length - 2} more`}</span>
                              <ChevronDown size={11} className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
                            </button>
                          )}
                        </div>
                        <ul className="space-y-1 text-xs text-[#061e43]/85 font-medium">
                          {(isExpanded ? project.deliverables : project.deliverables.slice(0, 2)).map((item, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <CheckCircle2 size={12} className="text-[#2e5994] mt-0.5 shrink-0" />
                              <span className={`text-[11px] leading-snug ${isExpanded ? "" : "line-clamp-1"}`}>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Card Footer: Tech Stack & CTA Button */}
                    <div>
                      {/* Technologies Chips */}
                      <div className="flex flex-wrap gap-1 mb-3">
                        {project.technologies.slice(0, 4).map((tech, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded text-[9px] font-sans font-bold bg-[#061e43]/5 text-[#061e43]"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-sans font-bold text-[#061e43]/60 bg-[#061e43]/[0.03]">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Inquiry Button */}
                      <button
                        type="button"
                        onClick={() => handleInquireProject(project.title)}
                        className="w-full py-2.5 px-4 rounded-xl text-xs font-bold font-sans transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer bg-[#061e43] hover:bg-[#0d2a58] text-white shadow-xs group/btn active:scale-[0.98]"
                      >
                        <span>Inquire About Model</span>
                        <ArrowRight size={13} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </AccordionRevealCard>
            );
          })}
        </div>

        {/* ========================================================================= */}
        {/* BOTTOM CALLOUT / STATS STRIP                                              */}
        {/* ========================================================================= */}
        <div className="mt-14 pt-8 border-t border-[#061e43]/10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-sans text-[#061e43]/70">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>AI / ML TEAM · 5 HIGH-PERFORMANCE INTELLIGENCE SYSTEMS READY FOR DEPLOYMENT</span>
          </div>

          <button
            type="button"
            onClick={() => handleInquireProject("Custom AI/ML Model Engineering & Architecture")}
            className="font-bold text-[#061e43] hover:text-[#2e5994] transition-colors flex items-center gap-1.5 cursor-pointer group"
          >
            <span>Request custom AI/ML model architecture consultation</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* IMAGE PREVIEW LIGHTBOX MODAL                                              */}
      {/* ========================================================================= */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#061e43]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 bg-[#061e43] text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-sans uppercase tracking-wider text-cyan-300 block">
                  AI / ML Team System Visual
                </span>
                <h4 className="text-base font-bold tracking-tight">{selectedImage.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close image preview"
              >
                <X size={16} />
              </button>
            </div>
            <div className="relative aspect-[16/10] bg-slate-900 w-full">
              <Image
                src={selectedImage.src}
                alt={selectedImage.title}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />
            </div>
            <div className="p-4 bg-slate-50 flex items-center justify-between text-xs text-[#061e43]/70 font-sans">
              <span>Image asset: {selectedImage.src}</span>
              <button
                type="button"
                onClick={() => {
                  const title = selectedImage.title;
                  setSelectedImage(null);
                  handleInquireProject(title);
                }}
                className="px-4 py-1.5 rounded-lg bg-[#061e43] text-white font-bold hover:bg-[#0d2a58] transition-colors cursor-pointer"
              >
                Consult on this Project &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AIMLTeam;
