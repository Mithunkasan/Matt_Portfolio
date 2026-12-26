"use client";

import React, { useState, useMemo, useRef } from "react";
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FadeIn } from "../animations/FadeIn";
import {
  PieChart,
  BrainCircuit,
  Binary,
  LayoutDashboard,
  CheckCircle2,
  ArrowRight,
  Sigma,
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

interface StackedDataCardProps {
  service: DataServiceItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isExpanded: boolean;
  shouldReduceMotion: boolean | null;
  onToggleExpand: (id: string) => void;
  onInquire: (title: string) => void;
}

function StackedDataCard({
  service,
  index,
  total,
  progress,
  isExpanded,
  shouldReduceMotion,
  onToggleExpand,
  onInquire,
}: StackedDataCardProps) {
  const segments = Math.max(1, total - 1);
  const segStep = 1 / segments;
  const enterStart = index === 0 ? 0 : (index - 1) * segStep;
  const enterEnd = index === 0 ? 0 : index * segStep;

  // Slide upward from below for index >= 1; index 0 starts prominently at center
  const y = useTransform(
    progress,
    index === 0 ? [0, 1] : [0, enterStart, enterEnd, 1],
    index === 0
      ? [0, -Math.min(total - 1, 3) * 5]
      : [220, 220, index * 4, index * 4 - Math.max(0, total - 1 - index) * 4]
  );

  // Subtle depth scale-down as subsequent cards stack on top
  const scale = useTransform(
    progress,
    index === 0
      ? [0, 1]
      : [0, enterStart, enterEnd, 1],
    index === 0
      ? [1, Math.max(0.92, 1 - (total - 1) * 0.018)]
      : [0.96, 0.96, 1, Math.max(0.94, 1 - Math.max(0, total - 1 - index) * 0.016)]
  );

  const opacity = useTransform(
    progress,
    index === 0 ? [0, 1] : [0, enterStart, enterStart + segStep * 0.2, 1],
    index === 0 ? [1, 1] : [0, 0, 1, 1]
  );

  return (
    <motion.div
      style={
        shouldReduceMotion
          ? undefined
          : {
              y,
              scale,
              opacity,
              zIndex: 10 + index * 10,
              willChange: "transform, opacity",
            }
      }
      className={`${
        shouldReduceMotion
          ? "relative w-[95%] sm:w-[88%] md:w-[84%] lg:w-[82%] mx-auto"
          : "absolute inset-x-0 mx-auto w-[95%] sm:w-[88%] md:w-[84%] lg:w-[82%]"
      }`}
    >
      <div className="rounded-2xl bg-white border border-[#061e43]/15 p-4 sm:p-5 lg:p-6 shadow-[0_18px_45px_rgba(6,30,67,0.12)] hover:border-[#061e43]/30 transition-colors duration-300 relative overflow-hidden">
        {/* Top Accent Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#061e43] via-[#2e5994] to-[#061e43]" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
          {/* Left Column: Header, Description, Tags & CTA */}
          <div className="md:col-span-6 flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-sans uppercase tracking-wider font-bold bg-[#061e43]/5 text-[#061e43] border border-[#061e43]/10 shrink-0">
                    {service.badge}
                  </span>
                  <p className="text-[10px] font-sans font-semibold uppercase tracking-wider text-[#2e5994] truncate">
                    {service.subtitle}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-[#061e43]/5 border border-[#061e43]/10 flex items-center justify-center shrink-0">
                  {service.icon}
                </div>
              </div>

              <h4 className="text-base sm:text-lg lg:text-xl font-bold text-[#061e43] tracking-tight leading-snug mb-1.5">
                {service.title}
              </h4>

              <p className="text-xs sm:text-[13px] text-[#061e43]/75 leading-relaxed font-medium">
                {service.description}
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <div className="flex flex-wrap gap-1.5">
                {service.toolsAndTags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-md text-[9.5px] font-sans font-bold bg-[#061e43]/5 text-[#061e43]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onInquire(service.title)}
                className="w-full sm:w-auto py-2 px-4 rounded-xl text-xs font-bold font-sans transition-all duration-150 inline-flex items-center justify-center gap-2 cursor-pointer bg-[#061e43] hover:bg-[#2e5994] text-white shadow-xs active:scale-[0.98]"
              >
                <span>Inquire for {service.badge}</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>

          {/* Right Column: Core Deliverables */}
          <div className="md:col-span-6 md:border-l md:border-[#061e43]/10 md:pl-5 pt-2 md:pt-0 border-t md:border-t-0 border-[#061e43]/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-sans uppercase tracking-wider text-[#061e43]/60 font-bold">
                Core Deliverables
              </span>
              {service.deliverables.length > 4 && (
                <button
                  type="button"
                  onClick={() => onToggleExpand(service.id)}
                  className="text-[10px] font-sans font-semibold text-[#2e5994] hover:text-[#061e43] cursor-pointer flex items-center gap-0.5 transition-colors"
                  aria-expanded={isExpanded}
                >
                  <span>{isExpanded ? "Show less" : `+${service.deliverables.length - 4} more`}</span>
                  <ChevronDown
                    size={11}
                    className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                  />
                </button>
              )}
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-1.5 text-xs text-[#061e43]/85 font-medium">
              {(isExpanded ? service.deliverables : service.deliverables.slice(0, 4)).map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 size={13} className="text-[#2e5994] mt-0.5 shrink-0" />
                  <span className="text-[11.5px] leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function DataScienceAnalytics() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [expandedServices, setExpandedServices] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const toggleServiceExpand = (id: string) => {
    setExpandedServices((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredServices = useMemo(() => {
    if (activeCategory === "all") return dataServices;
    return dataServices.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 34,
    mass: 0.25,
    restDelta: 0.0005,
  });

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

  const stackScrollHeight =
    shouldReduceMotion || filteredServices.length <= 1
      ? undefined
      : `${100 + (filteredServices.length - 1) * 70}vh`;

  return (
    <section
      ref={sectionRef}
      id="data-science"
      style={stackScrollHeight ? { height: stackScrollHeight } : undefined}
      className={`bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10 overflow-x-clip ${
        shouldReduceMotion ? "py-16 sm:py-20" : ""
      }`}
    >
      <div
        className={
          shouldReduceMotion
            ? "relative"
            : "sticky top-0 h-screen flex flex-col pt-[76px] sm:pt-[80px] xl:pt-[84px] pb-4 overflow-hidden"
        }
      >
        {/* Background Subtle Gradient Blobs */}
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-[radial-gradient(circle,rgba(59,130,246,0.05)_0%,transparent_70%)] rounded-full pointer-events-none" />
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-[radial-gradient(circle,rgba(46,89,148,0.05)_0%,transparent_70%)] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10 my-auto">
          {/* Section Header */}
          <div className="text-center space-y-2 max-w-3xl mx-auto mb-5 sm:mb-6">
            <FadeIn direction="up">
              <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight">
                Data Science & Analytics
              </h2>
            </FadeIn>

            <FadeIn direction="up" delay={0.1}>
              <p className="text-xs sm:text-sm lg:text-base font-semibold text-[#2e5994] tracking-tight">
                Transforming Data into Intelligence. Turning Insights into Impact.
              </p>
            </FadeIn>

            <FadeIn direction="up" delay={0.15}>
              <p className="text-[11px] sm:text-xs lg:text-sm text-[#061e43]/80 leading-relaxed font-medium line-clamp-2 sm:line-clamp-none">
                At <strong className="text-[#061e43]">Matt AI Solutions</strong>, our Data Science team
                transforms complex datasets into meaningful insights, intelligent models, and data-driven
                solutions. We combine statistical techniques, advanced analytics, machine learning, and
                data visualization to help researchers, businesses, and organizations make informed
                decisions.
              </p>
            </FadeIn>
          </div>

          {/* Services Category Switcher & Stacked Cards */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4 sm:mb-5 px-1">
              <div>
                <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-wider text-[#2e5994] font-bold">
                  Specialized Competencies
                </span>
                <h3 className="text-base sm:text-xl md:text-2xl font-bold text-[#061e43] tracking-tight mt-0.5">
                  Our Data Science & Analytics Services
                </h3>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap items-center gap-1 bg-white p-1 rounded-xl border border-[#061e43]/15 shadow-2xs self-start sm:self-auto">
                {[
                  { id: "all", label: "All Services" },
                  { id: "statistics", label: "Statistical & Qualitative" },
                  { id: "ml", label: "Machine & Deep Learning" },
                  { id: "bi", label: "BI & Visualization" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-sans font-bold transition-all duration-150 cursor-pointer ${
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

            {/* Stacked Card Stage */}
            <div
              className={
                shouldReduceMotion
                  ? "space-y-6"
                  : "relative w-full h-[420px] sm:h-[360px] md:h-[310px] lg:h-[320px] flex items-center justify-center"
              }
            >
              {filteredServices.map((service, index) => (
                <StackedDataCard
                  key={service.id}
                  service={service}
                  index={index}
                  total={filteredServices.length}
                  progress={smoothProgress}
                  isExpanded={!!expandedServices[service.id]}
                  shouldReduceMotion={shouldReduceMotion}
                  onToggleExpand={toggleServiceExpand}
                  onInquire={handleInquireDataScience}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DataScienceAnalytics;

