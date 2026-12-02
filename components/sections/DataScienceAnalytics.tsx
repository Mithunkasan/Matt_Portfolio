"use client";

import React, { useState, useMemo } from "react";
import { FadeIn } from "../animations/FadeIn";
import {
  BarChart3,
  PieChart,
  BrainCircuit,
  Binary,
  LayoutDashboard,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Compass,
  Filter,
  Cpu,
  Layers,
  FileSpreadsheet,
  Sigma,
  TrendingUp,
  ChevronDown,
} from "lucide-react";

interface DataServiceItem {
  id: string;
  stepNumber: string;
  category: "statistics" | "ml" | "bi";
  title: string;
  subtitle: string;
  badge: string;
  icon: React.ReactNode;
  description: string;
  deliverables: string[];
  toolsAndTags: string[];
}

const dataServices: DataServiceItem[] = [
  {
    id: "statistical-analysis",
    stepNumber: "01",
    category: "statistics",
    title: "Statistical Data Analysis",
    subtitle: "Service 01 · Quantitative Rigor",
    badge: "Statistical Analysis",
    icon: <Sigma size={20} className="text-[#2e5994]" />,
    description:
      "We provide statistical analysis solutions to support academic research, scientific studies, and business decision-making.",
    deliverables: [
      "SPSS statistical analysis",
      "Descriptive and inferential statistics",
      "Hypothesis testing",
      "Correlation and regression analysis",
      "ANOVA and other statistical tests",
      "Data interpretation and reporting",
      "Research data analysis",
    ],
    toolsAndTags: ["SPSS", "Hypothesis Testing", "ANOVA", "Regression", "Inferential"],
  },
  {
    id: "thematic-analysis",
    stepNumber: "02",
    category: "statistics",
    title: "Thematic Analysis",
    subtitle: "Service 02 · Qualitative Insight",
    badge: "Qualitative Research",
    icon: <PieChart size={20} className="text-[#061e43]" />,
    description:
      "We support qualitative research through structured thematic analysis, helping researchers identify meaningful patterns and insights from qualitative data.",
    deliverables: [
      "Qualitative data analysis",
      "Theme identification and classification",
      "Coding and categorization",
      "Pattern identification",
      "Research findings interpretation",
      "Thematic reporting",
    ],
    toolsAndTags: ["Qualitative Coding", "Pattern Synthesis", "Theme Hierarchy", "Context Analysis"],
  },
  {
    id: "machine-learning",
    stepNumber: "03",
    category: "ml",
    title: "Machine Learning",
    subtitle: "Service 03 · Predictive Modeling",
    badge: "Predictive AI",
    icon: <BrainCircuit size={20} className="text-[#1d4370]" />,
    description:
      "We develop machine learning solutions that identify patterns, learn from data, and support intelligent predictions.",
    deliverables: [
      "Supervised and unsupervised learning",
      "Classification and regression models",
      "Clustering and segmentation",
      "Predictive analytics",
      "Feature engineering and selection",
      "Model evaluation and optimization",
    ],
    toolsAndTags: ["Supervised ML", "Clustering", "Feature Engineering", "Predictive Analytics"],
  },
  {
    id: "deep-learning",
    stepNumber: "04",
    category: "ml",
    title: "Deep Learning & Model Development",
    subtitle: "Service 04 · Neural Architectures",
    badge: "Deep Learning",
    icon: <Binary size={20} className="text-[#0a2348]" />,
    description:
      "Our team works on deep learning techniques to develop intelligent models for complex data-driven problems.",
    deliverables: [
      "Neural network development",
      "Deep learning model design",
      "Model training and validation",
      "Predictive model development",
      "Performance evaluation",
      "Model optimization",
    ],
    toolsAndTags: ["Neural Networks", "Deep Learning", "Model Training", "Loss Optimization"],
  },
  {
    id: "data-visualization",
    stepNumber: "05",
    category: "bi",
    title: "Data Visualization & Business Intelligence",
    subtitle: "Service 05 · Visual Analytics",
    badge: "BI & Dashboards",
    icon: <LayoutDashboard size={20} className="text-[#244b80]" />,
    description:
      "We transform complex datasets into interactive dashboards and visual reports that make important information easier to understand.",
    deliverables: [
      "Tableau Dashboard Development",
      "Microsoft Power BI Dashboard Development",
      "Interactive data visualization",
      "KPI monitoring and reporting",
      "Business performance dashboards",
      "Data-driven reporting solutions",
    ],
    toolsAndTags: ["Tableau", "Power BI", "KPI Telemetry", "Interactive Visuals", "Executive Dashboards"],
  },
];

const toolkitPillars = [
  {
    domain: "Statistical Analysis",
    tool: "SPSS",
    desc: "Rigorous statistical analysis, hypothesis testing, ANOVA, descriptive and inferential reporting for academic and clinical research.",
    badge: "Quantitative Rigor",
    icon: FileSpreadsheet,
    accent: "bg-blue-500/10 text-[#061e43]",
  },
  {
    domain: "Machine Learning",
    tool: "ML Algorithms & Predictive Modeling",
    desc: "Supervised and unsupervised models, classification, regression, clustering, feature engineering, and cross-validation.",
    badge: "Predictive Intelligence",
    icon: Cpu,
    accent: "bg-[#2e5994]/10 text-[#2e5994]",
  },
  {
    domain: "Deep Learning",
    tool: "Neural Networks & Deep Models",
    desc: "Advanced neural architectures, deep network design, training pipelines, loss optimization, and high-dimensional problem solving.",
    badge: "Cognitive Models",
    icon: Layers,
    accent: "bg-indigo-500/10 text-indigo-800",
  },
  {
    domain: "Business Intelligence",
    tool: "Tableau & Microsoft Power BI",
    desc: "Interactive enterprise dashboards, KPI telemetry monitoring, business performance visuals, and automated reporting systems.",
    badge: "Decision Visuals",
    icon: TrendingUp,
    accent: "bg-emerald-500/10 text-emerald-800",
  },
];

const dataDrivenApproach = [
  {
    step: "01",
    title: "Data Understanding",
    desc: "Understanding research objectives, business requirements, and available datasets to define analytical boundaries.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Data Preparation",
    desc: "Organizing, cleaning, formatting, and feature-engineering data for accurate analysis and robust statistical modeling.",
    icon: Filter,
  },
  {
    step: "03",
    title: "Analysis & Model Development",
    desc: "Applying statistical methods, machine learning, and deep learning techniques tailored to target outcomes.",
    icon: BrainCircuit,
  },
  {
    step: "04",
    title: "Visualization & Insights",
    desc: "Presenting findings through meaningful visualizations, interactive dashboards, and executive analytical reports.",
    icon: BarChart3,
  },
  {
    step: "05",
    title: "Evaluation & Optimization",
    desc: "Evaluating analytical results against metrics and improving model accuracy, interpretability, and reporting fidelity.",
    icon: CheckCircle2,
  },
];

export function DataScienceAnalytics() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [expandedServices, setExpandedServices] = useState<Record<string, boolean>>({});

  const toggleServiceExpand = (id: string) => {
    setExpandedServices((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredServices = useMemo(() => {
    if (activeCategory === "all") return dataServices;
    return dataServices.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const handleInquireDataScience = (serviceTitle: string) => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      const briefInput = document.getElementById("brief") as HTMLTextAreaElement | null;
      if (briefInput) {
        briefInput.value = `I am interested in Data Science & Analytics consulting regarding: ${serviceTitle}. Please share project scope, methodology, and timeline.`;
        briefInput.focus();
      }
    }
  };

  return (
    <section
      id="data-science"
      className="py-16 sm:py-20 lg:py-24 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10 overflow-hidden"
    >
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-blue-500/[0.04] blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-[#2e5994]/[0.04] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* ========================================================================= */}
        {/* SECTION HEADER                                                            */}
        {/* ========================================================================= */}
        <div className="text-center space-y-3.5 max-w-3xl mx-auto mb-14">
          <FadeIn direction="up">
            <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight">
              Data Science & Analytics
            </h2>
          </FadeIn>

          <FadeIn direction="up" delay={0.15}>
            <p className="text-sm sm:text-base font-semibold text-[#2e5994] tracking-tight">
              Transforming Data into Intelligence. Turning Insights into Impact.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <p className="text-xs sm:text-sm text-[#061e43]/80 leading-relaxed font-medium">
              At <strong className="text-[#061e43]">Matt AI Solutions</strong>, our Data Science team
              transforms complex datasets into meaningful insights, intelligent models, and data-driven
              solutions. We combine statistical techniques, advanced analytics, machine learning, and
              data visualization to help researchers, businesses, and organizations make informed
              decisions.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.25}>
            <p className="text-xs sm:text-sm text-[#061e43]/70 leading-relaxed font-medium">
              From statistical analysis and predictive model development to interactive business
              intelligence dashboards, we deliver data-focused solutions that turn information into
              actionable knowledge.
            </p>
          </FadeIn>
        </div>

        {/* ========================================================================= */}
        {/* SERVICES CATEGORY SWITCHER & CARDS                                        */}
        {/* ========================================================================= */}
        <div className="mb-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 px-1">
            <div>
              <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-wider text-[#2e5994] font-bold">
                Specialized Competencies
              </span>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#061e43] tracking-tight mt-0.5">
                Our Data Science & Analytics Services
              </h3>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 bg-white p-1 rounded-xl border border-[#061e43]/15 shadow-2xs">
              {[
                { id: "all", label: "All Services" },
                { id: "statistics", label: "Statistical & Qualitative" },
                { id: "ml", label: "Machine & Deep Learning" },
                { id: "bi", label: "BI & Visualization" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-sans font-bold transition-all duration-150 cursor-pointer ${
                    activeCategory === tab.id
                      ? "bg-[#061e43] text-white shadow-xs"
                      : "text-[#061e43]/70 hover:text-[#061e43] hover:bg-[#061e43]/5"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service, index) => {
              const isExpanded = !!expandedServices[service.id];
              return (
                <FadeIn key={service.id} direction="up" delay={index * 0.08}>
                  <div className="h-full rounded-2xl bg-white border border-[#061e43]/12 p-4 sm:p-5 flex flex-col justify-between hover:border-[#061e43]/30 hover:shadow-lg transition-all duration-300 shadow-2xs group relative overflow-hidden">
                    {/* Top Accent Line */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#061e43] via-[#2e5994] to-[#061e43] opacity-0 group-hover:opacity-100 transition-opacity" />

                    {/* Header */}
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-sans uppercase tracking-wider font-bold bg-[#061e43]/5 text-[#061e43] border border-[#061e43]/10">
                          {service.badge}
                        </span>
                        <div className="w-8 h-8 rounded-xl bg-[#061e43]/5 border border-[#061e43]/10 flex items-center justify-center group-hover:bg-[#061e43]/10 transition-colors shrink-0">
                          {service.icon}
                        </div>
                      </div>

                      <p className="text-[10px] font-sans font-semibold uppercase tracking-wider text-[#2e5994] mb-0.5">
                        {service.subtitle}
                      </p>

                      <h4 className="text-base sm:text-lg font-bold text-[#061e43] tracking-tight leading-snug mb-1.5 group-hover:text-[#2e5994] transition-colors line-clamp-1">
                        {service.title}
                      </h4>

                      <p className="text-xs text-[#061e43]/75 leading-relaxed font-medium line-clamp-2">
                        {service.description}
                      </p>

                      {/* Scope / Deliverables List with Accordion Toggle */}
                      <div className="my-3 py-2.5 border-y border-[#061e43]/10">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[9.5px] font-sans uppercase tracking-wider text-[#061e43]/60 font-bold">
                            Core Deliverables:
                          </span>
                          {service.deliverables.length > 3 && (
                            <button
                              type="button"
                              onClick={() => toggleServiceExpand(service.id)}
                              className="text-[10px] font-sans font-semibold text-[#2e5994] hover:text-[#061e43] cursor-pointer flex items-center gap-0.5 transition-colors"
                              aria-expanded={isExpanded}
                            >
                              <span>{isExpanded ? "Show less" : `+${service.deliverables.length - 3} more`}</span>
                              <ChevronDown size={11} className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
                            </button>
                          )}
                        </div>
                        <ul className="space-y-1 text-xs text-[#061e43]/85 font-medium">
                          {(isExpanded ? service.deliverables : service.deliverables.slice(0, 3)).map((item, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <CheckCircle2 size={12} className="text-[#2e5994] mt-0.5 shrink-0" />
                              <span className={`text-[11px] leading-snug ${isExpanded ? "" : "line-clamp-1"}`}>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Footer & CTA */}
                    <div>
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mb-3">
                        {service.toolsAndTags.slice(0, 4).map((tag, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded-md text-[9px] font-sans font-bold bg-[#061e43]/5 text-[#061e43]"
                          >
                            {tag}
                          </span>
                        ))}
                        {service.toolsAndTags.length > 4 && (
                          <span className="px-1.5 py-0.5 rounded-md text-[9px] font-sans font-bold text-[#061e43]/60 bg-[#061e43]/[0.03]">
                            +{service.toolsAndTags.length - 4}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleInquireDataScience(service.title)}
                        className="w-full py-2.5 px-4 rounded-xl text-xs font-bold font-sans transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer bg-[#061e43]/5 hover:bg-[#061e43] hover:text-white text-[#061e43] group/btn active:scale-[0.98]"
                      >
                        <span>Inquire for {service.badge}</span>
                        <ArrowRight size={13} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* TECHNOLOGY & ANALYTICS TOOLKIT                                            */}
        {/* ========================================================================= */}
        <div className="mb-20 rounded-2xl bg-white border border-[#061e43]/12 p-8 sm:p-10 shadow-xs">
          <div className="max-w-2xl mx-auto text-center space-y-2 mb-10">
            <span className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full text-[10px] font-sans uppercase tracking-wider font-bold bg-[#061e43]/5 text-[#061e43] border border-[#061e43]/10">
              <Sparkles size={11} className="text-[#2e5994]" />
              Standardized Stack
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-[#061e43] tracking-tight">
              Our Technology & Analytics Toolkit
            </h3>
            <p className="text-xs sm:text-sm text-[#061e43]/75 font-medium">
              Industry-standard analytical environments, statistical software, and visual intelligence platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {toolkitPillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={idx}
                  className="rounded-xl bg-[#fafcfd] border border-[#061e43]/10 p-5 flex flex-col justify-between hover:border-[#061e43]/30 hover:bg-white transition-all shadow-2xs group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#2e5994]">
                         {pillar.badge}
                      </span>
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${pillar.accent}`}>
                        <IconComp size={18} />
                      </div>
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-[#061e43] mb-1">
                      {pillar.domain}
                    </h4>
                    <span className="inline-block px-2 py-0.5 rounded text-[11px] font-sans font-bold bg-[#061e43]/5 text-[#061e43] mb-2.5">
                      {pillar.tool}
                    </span>
                    <p className="text-xs text-[#061e43]/75 leading-relaxed font-medium">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-[#061e43]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-[#061e43]/70">
            <span>LOOKING FOR APPLIED AI & MACHINE LEARNING CASE STUDIES?</span>
            <a
              href="#ai-ml-team"
              className="font-bold text-[#061e43] hover:text-[#2e5994] transition-colors flex items-center gap-1.5 group"
            >
              <span>Explore AI / ML Team Deployments (VLSI, Medical AI, Vision, Fraud)</span>
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* OUR DATA-DRIVEN APPROACH (01 - 05)                                        */}
        {/* ========================================================================= */}
        <div className="mb-20">
          <div className="text-center space-y-2.5 max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#061e43]/15 bg-[#061e43]/5 text-[10px] font-sans uppercase tracking-[0.2em] font-bold text-[#061e43]">
              Methodological Rigor
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-[#061e43] tracking-tight">
              Our Data-Driven Approach
            </h3>
            <p className="text-xs sm:text-sm text-[#061e43]/75 font-medium">
              A structured 5-phase analytical lifecycle moving from raw observations to validated intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {dataDrivenApproach.map((phase) => {
              const IconComp = phase.icon;
              return (
                <div
                  key={phase.step}
                  className="rounded-2xl bg-white border border-[#061e43]/10 p-5 flex flex-col justify-between hover:border-[#061e43]/30 hover:shadow-md transition-all shadow-2xs group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl font-bold font-sans text-[#061e43]/25 group-hover:text-[#2e5994] transition-colors">
                        {phase.step}
                      </span>
                      <div className="w-8 h-8 rounded-lg bg-[#061e43]/5 text-[#061e43] flex items-center justify-center">
                        <IconComp size={16} />
                      </div>
                    </div>

                    <h4 className="text-sm font-bold text-[#061e43] mb-1.5 tracking-tight">
                      {phase.title}
                    </h4>

                    <p className="text-xs text-[#061e43]/75 leading-relaxed font-medium">
                      {phase.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-[#061e43]/10 text-[9.5px] font-sans font-bold text-[#2e5994]">
                    Phase {phase.step} of 05
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* OUR COMMITMENT & CTA BANNER                                               */}
        {/* ========================================================================= */}
        <FadeIn direction="up">
          <div className="rounded-2xl bg-gradient-to-br from-[#061e43] via-[#0d2a58] to-[#061e43] text-white p-8 sm:p-12 shadow-xl relative overflow-hidden">
            {/* Ambient Ambient Gradients */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-cyan-500/10 blur-[90px] rounded-full pointer-events-none" />

            <div className="relative z-10 max-w-4xl mx-auto text-center space-y-5">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight leading-snug">
                Turning Data into Decisions Through Intelligence and Innovation.
              </h3>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-3xl mx-auto font-medium">
                We believe data has the power to solve complex problems and create meaningful
                opportunities. Our Data Science team combines analytical thinking, modern
                technologies, and research-driven methodologies to transform raw data into valuable
                insights and intelligent solutions.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => handleInquireDataScience("Comprehensive Data Science & Analytics Consultation")}
                  className="px-6 py-3.5 rounded-xl bg-white text-[#061e43] hover:bg-slate-100 font-bold text-sm tracking-tight transition-all duration-150 shadow-md flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95"
                >
                  <span>Inquire for Data Science Consultation</span>
                  <ArrowRight size={15} />
                </button>
                <a
                  href="#contact"
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm tracking-tight transition-all duration-150 flex items-center gap-2 cursor-pointer"
                >
                  <span>Connect with Analytics Advisory</span>
                </a>
              </div>

              <div className="pt-2 text-xs font-sans text-white/60">
                Matt AI Solutions · Turning Data into Decisions
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default DataScienceAnalytics;

