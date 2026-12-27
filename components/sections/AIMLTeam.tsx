"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "../animations/FadeIn";
import {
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
    status: "EDA Verified",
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
  const shouldReduceMotion = useReducedMotion();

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
      className="py-16 sm:py-20 lg:py-24 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12 sm:mb-16">
          <FadeIn direction="up">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2e5994] mb-1.5">
              AI &amp; Machine Learning Engineering
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight">
              AI &amp; Machine Learning Team Deployments
            </h2>
          </FadeIn>

          <FadeIn direction="up" delay={0.12}>
            <p className="text-sm sm:text-base text-[#061e43]/75 leading-relaxed font-normal">
              Engineered and validated by our dedicated AI &amp; Machine Learning team—from hardware
              EDA verification and biomedical computer vision to supply chain forecasting and fraud
              prevention.
            </p>
          </FadeIn>
        </div>

        {/* Clean Alternating Case-Study List */}
        <div className="space-y-8 sm:space-y-10">
          {aimlProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const isExpanded = !!expandedProjects[project.id];

            return (
              <motion.article
                key={project.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group rounded-2xl bg-white border border-[#061e43]/10 hover:border-[#061e43]/25 shadow-[0_2px_16px_rgba(6,30,67,0.04)] hover:shadow-[0_12px_32px_rgba(6,30,67,0.08)] transition-all duration-300 p-5 sm:p-6 lg:p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center">
                  {/* Visual & Benchmark Column (5 cols) */}
                  <div className={`lg:col-span-5 space-y-3 ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="relative rounded-xl overflow-hidden bg-slate-100 border border-[#061e43]/10 aspect-[16/10] lg:aspect-[4/3]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        loading="lazy"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <button
                        type="button"
                        onClick={() => setSelectedImage({ src: project.image, title: project.title })}
                        className="absolute bottom-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#061e43] border border-[#061e43]/10 shadow-xs flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                        aria-label={`View enlarged visual of ${project.title}`}
                        title="Enlarge Image"
                      >
                        <Maximize2 size={13} />
                      </button>
                    </div>

                    {/* Clean Benchmark Strip Below Image */}
                    <div className="grid grid-cols-2 divide-x divide-[#061e43]/10 rounded-xl bg-slate-50 border border-[#061e43]/8 py-2.5 px-3">
                      {project.metrics.map((metric, i) => (
                        <div key={i} className={i === 0 ? "pr-3" : "pl-3"}>
                          <span className="block text-[10px] font-medium uppercase tracking-wider text-[#061e43]/55">
                            {metric.label}
                          </span>
                          <span className="block text-sm font-bold text-[#061e43] mt-0.5">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Specification Column (7 cols) */}
                  <div
                    className={`lg:col-span-7 flex flex-col justify-between space-y-4 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div>
                      {/* Metadata Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2e5994]">
                          {project.badge}
                        </span>
                        {project.status && (
                          <span className="text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-[#061e43]/75 border border-[#061e43]/10">
                            {project.status}
                          </span>
                        )}
                      </div>

                      {/* Title & Tagline */}
                      <h3 className="text-lg sm:text-xl font-bold text-[#061e43] group-hover:text-[#2e5994] transition-colors tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] font-medium text-[#061e43]/60 mt-0.5 mb-3">
                        {project.tagline}
                      </p>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-[#061e43]/75 leading-relaxed font-normal mb-4">
                        {project.description}
                      </p>

                      {/* Capabilities */}
                      <div className="pt-3 border-t border-[#061e43]/8">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#061e43]/55">
                            Core Capabilities
                          </span>
                          {project.deliverables.length > 2 && (
                            <button
                              type="button"
                              onClick={() => toggleCapabilities(project.id)}
                              className="sm:hidden text-[11px] font-semibold text-[#2e5994] hover:text-[#061e43] cursor-pointer flex items-center gap-0.5 transition-colors"
                              aria-expanded={isExpanded}
                            >
                              <span>
                                {isExpanded
                                  ? "Show less"
                                  : `+${project.deliverables.length - 2} more`}
                              </span>
                              <ChevronDown
                                size={12}
                                className={`transition-transform duration-200 ${
                                  isExpanded ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                          )}
                        </div>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-[#061e43]/80">
                          {project.deliverables.map((item, i) => {
                            const hiddenOnMobile = !isExpanded && i >= 2;
                            return (
                              <li
                                key={i}
                                className={`items-start gap-2 ${
                                  hiddenOnMobile ? "hidden sm:flex" : "flex"
                                }`}
                              >
                                <CheckCircle2
                                  size={13}
                                  className="text-[#2e5994] mt-0.5 shrink-0"
                                />
                                <span className="text-[12px] leading-snug">{item}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>

                    {/* Footer: Tech Tags & CTA */}
                    <div className="pt-3 border-t border-[#061e43]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-[#061e43]/75"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleInquireProject(project.title)}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer bg-[#061e43] hover:bg-[#0d2a58] text-white shrink-0"
                      >
                        <span>Inquire About Model</span>
                        <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Consultation Strip */}
        <div className="mt-12 pt-6 border-t border-[#061e43]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#061e43]/65">
          <span>AI &amp; Machine Learning Team · 5 Production-Ready Systems</span>
          <button
            type="button"
            onClick={() => handleInquireProject("Custom AI/ML Model Engineering & Architecture")}
            className="font-semibold text-[#061e43] hover:text-[#2e5994] transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span>Request custom AI/ML architecture consultation</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Image Preview Lightbox */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#061e43]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-[#061e43]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 bg-[#061e43] text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-white/70 block">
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
            <div className="p-4 bg-slate-50 flex items-center justify-between text-xs text-[#061e43]/70">
              <span>{selectedImage.title}</span>
              <button
                type="button"
                onClick={() => {
                  const title = selectedImage.title;
                  setSelectedImage(null);
                  handleInquireProject(title);
                }}
                className="px-4 py-1.5 rounded-lg bg-[#061e43] text-white font-semibold hover:bg-[#0d2a58] transition-colors cursor-pointer"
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
