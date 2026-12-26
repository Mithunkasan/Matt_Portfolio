"use client";

import React, { useState, useRef, useEffect } from "react";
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
  FileText,
  Award,
  SearchCheck,
  GraduationCap,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

interface ResearchServiceItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  accentColor: string;
  icon: React.ReactNode;
  description: string;
  bullets: string[];
  tags: string[];
}

const researchServicesData: ResearchServiceItem[] = [
  {
    id: "paper-dev",
    title: "Research Paper Development",
    subtitle: "Service 01 · Manuscript Architecture",
    badge: "Paper Development",
    accentColor: "#2e5994",
    icon: <FileText size={18} className="text-[#2e5994]" />,
    description:
      "End-to-end guidance transforming novel research ideas into structured, publication-grade academic papers aligned with global scholarship standards.",
    bullets: [
      "Research topic identification and refinement",
      "Literature review and research gap analysis",
      "Research methodology and framework development",
      "Research paper structuring and formatting",
      "Academic writing and manuscript preparation",
      "Reference and citation formatting",
    ],
    tags: ["Topic Refinement", "Methodology", "Manuscript Prep", "Citations"],
  },
  {
    id: "publications",
    title: "International Journal & Conference Publications",
    subtitle: "Service 02 · Global Scholarly Reach",
    badge: "IEEE & International",
    accentColor: "#061e43",
    icon: <Award size={18} className="text-[#061e43]" />,
    description:
      "Publication guidance and manuscript preparation support for research intended for recognized academic journals, IEEE platforms, and premier international conferences.",
    bullets: [
      "IEEE publication platforms manuscript alignment",
      "Recognized international academic journals and conferences",
      "Conference track selection and presentation guidance",
      "Reviewer response letter structuring and revisions",
      "Camera-ready submission verification",
    ],
    tags: ["IEEE Venues", "Intl Journals", "Peer Review", "Conference Ready"],
  },
  {
    id: "indexing-guidance",
    title: "Journal Indexing & Publication Guidance",
    subtitle: "Service 03 · Quality Standards",
    badge: "Scopus & SCIE",
    accentColor: "#1d4370",
    icon: <SearchCheck size={18} className="text-[#1d4370]" />,
    description:
      "Helping researchers navigate journal selection, citation metrics, impact factors, and stringent indexing standards of major scholarly databases.",
    bullets: [
      "Scopus indexed database navigation and verification",
      "Science Citation Index Expanded (SCIE) criteria",
      "Quartile ranking advisory (Q1, Q2, Q3, Q4)",
      "Predatory journal avoidance and ethics compliance",
      "Submission guidelines and journal scope alignment",
    ],
    tags: ["Scopus", "SCIE Indexed", "Q1-Q4 Advisory", "Scope Matching"],
  },
  {
    id: "thesis-dissertation",
    title: "Thesis & Dissertation Support",
    subtitle: "Service 04 · Academic Mentorship",
    badge: "PhD & Postgraduate",
    accentColor: "#0a2348",
    icon: <GraduationCap size={18} className="text-[#0a2348]" />,
    description:
      "Comprehensive advisory for scholars at every milestone of their academic trajectory, from proposal submission to final dissertation defense.",
    bullets: [
      "PhD and postgraduate thesis support",
      "Thesis structure and chapter development",
      "Research proposal preparation and defense decks",
      "Literature review assistance and synthesis",
      "Research methodology guidance and validation",
      "Data analysis, statistical interpretation & documentation",
    ],
    tags: ["PhD Mentorship", "Chapter Writing", "Data Analysis", "Defense Prep"],
  },
  {
    id: "publisher-support",
    title: "International Publisher Support",
    subtitle: "Service 05 · Publishing Houses",
    badge: "Global Publishers",
    accentColor: "#244b80",
    icon: <BookOpen size={18} className="text-[#244b80]" />,
    description:
      "Manuscript preparation tailored to the editorial guidelines of the world's most prestigious academic publishing consortiums.",
    bullets: [
      "Springer Nature & Elsevier journal formatting",
      "Wiley & Taylor & Francis author instructions",
      "SAGE Publishing & MDPI open access guidelines",
      "Emerald Publishing compliance & review protocols",
      "Author rights, licensing, and copyright assistance",
    ],
    tags: ["Springer", "Elsevier", "Wiley", "Taylor & Francis", "SAGE"],
  },
];

interface LayoutConfig {
  mode: "desktop" | "laptop" | "tablet" | "mobile";
  stepX: number;
  arcDrop: number;
  crownLift: number;
  angleStep: number;
}

function getLayoutConfig(width: number): LayoutConfig {
  if (width >= 1280) {
    return { mode: "desktop", stepX: 225, arcDrop: 16, crownLift: 20, angleStep: 7 };
  }
  if (width >= 1024) {
    return { mode: "laptop", stepX: 175, arcDrop: 14, crownLift: 18, angleStep: 6.5 };
  }
  if (width >= 640) {
    return { mode: "tablet", stepX: 98, arcDrop: 12, crownLift: 16, angleStep: 8 };
  }
  return { mode: "mobile", stepX: 26, arcDrop: 10, crownLift: 14, angleStep: 9 };
}

interface RummyDeckCardProps {
  item: ResearchServiceItem;
  index: number;
  progress: MotionValue<number>;
  layout: LayoutConfig;
  isHovered: boolean;
  isCenterCard: boolean;
  shouldReduceMotion: boolean | null;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onToggleTap: () => void;
  onInquire: (title: string) => void;
}

function RummyDeckCard({
  item,
  index,
  progress,
  layout,
  isHovered,
  isCenterCard,
  shouldReduceMotion,
  onHoverStart,
  onHoverEnd,
  onToggleTap,
  onInquire,
}: RummyDeckCardProps) {
  // Center card is index 2 (offsets: -2, -1, 0, +1, +2)
  const offset = index - 2;
  const dist = Math.abs(offset);

  // Curved symmetrical peacock-feather / Rummy fan coordinates
  const targetX = offset * layout.stepX;
  const targetY = offset * offset * layout.arcDrop - layout.crownLift;
  const targetRotate = offset * layout.angleStep;

  // Inner feathers (|offset| = 1) begin fanning slightly before outer feathers (|offset| = 2)
  const startP = dist === 0 ? 0 : dist === 1 ? 0.02 : 0.1;
  const endP = dist === 0 ? 0.55 : dist === 1 ? 0.68 : 0.85;

  const x = useTransform(progress, [startP, endP, 1], [0, targetX, targetX]);
  const y = useTransform(progress, [startP, endP, 1], [0, targetY, targetY]);
  const rotate = useTransform(progress, [startP, endP, 1], [0, targetRotate, targetRotate]);
  const scale = useTransform(
    progress,
    [startP, endP, 1],
    [isCenterCard ? 1 : 0.88, 1, 1]
  );
  const opacity = useTransform(
    progress,
    [startP, startP + 0.06, startP + 0.22, 1],
    [isCenterCard ? 1 : 0, isCenterCard ? 1 : 0.7, 1, 1]
  );

  const baseZIndex = isCenterCard ? 30 : 20 - dist * 4;
  const zIndex = isHovered ? 60 : baseZIndex;
  const hoverScale = layout.mode === "mobile" ? 1.04 : layout.mode === "tablet" ? 1.05 : 1.06;
  const hoverShiftX = layout.mode === "mobile" || layout.mode === "tablet" ? -targetX * 0.35 : 0;
  const hoverShiftY = -targetY - (layout.mode === "mobile" ? 12 : 24);

  return (
    <motion.div
      style={
        shouldReduceMotion
          ? { zIndex }
          : {
              x,
              y,
              rotate,
              scale,
              opacity,
              zIndex,
              transformOrigin: "50% 110%",
              willChange: "transform, opacity",
            }
      }
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onClick={onToggleTap}
      className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${
        layout.mode === "mobile"
          ? "w-[280px]"
          : layout.mode === "tablet"
          ? "w-[270px]"
          : layout.mode === "laptop"
          ? "w-[295px]"
          : "w-[350px]"
      }`}
    >
      <motion.div
        animate={{
          scale: isHovered ? hoverScale : 1,
          x: isHovered ? hoverShiftX : 0,
          y: isHovered ? hoverShiftY : 0,
          rotate: isHovered && !shouldReduceMotion ? -targetRotate : 0,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        className={`w-full rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between relative select-none transition-shadow duration-300 ${
          isHovered
            ? "bg-white border-2 border-[#2e5994]/55 shadow-[0_28px_70px_rgba(6,30,67,0.28)] ring-2 ring-[#2e5994]/20 h-auto overflow-visible"
            : "bg-white border border-[#061e43]/15 shadow-[0_14px_34px_rgba(6,30,67,0.12)] min-h-[245px] sm:min-h-[255px] overflow-hidden cursor-pointer"
        }`}
      >
        {/* Top Accent Bar */}
        <div
          className={`absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-gradient-to-r from-[#061e43] via-[#2e5994] to-[#061e43] transition-opacity duration-300 ${
            isHovered || isCenterCard ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Top Section */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-2 min-w-0">
              <span className="px-2 py-0.5 rounded-full text-[9px] xl:text-[10px] font-sans uppercase tracking-wider font-bold bg-[#061e43]/5 text-[#061e43] border border-[#061e43]/10 shrink-0">
                {item.badge}
              </span>
              <p className="text-[9px] xl:text-[10px] font-sans font-semibold uppercase tracking-wider text-[#2e5994] truncate">
                {item.subtitle}
              </p>
            </div>
            <div className="w-7 h-7 rounded-lg bg-[#061e43]/5 border border-[#061e43]/10 flex items-center justify-center text-[#2e5994] shrink-0">
              {item.icon}
            </div>
          </div>

          <h3 className="text-sm xl:text-[15px] font-bold text-[#061e43] tracking-tight leading-snug">
            {item.title}
          </h3>

          <p className="text-[11px] xl:text-xs text-[#061e43]/75 mt-1 leading-snug font-medium">
            {item.description}
          </p>
        </div>

        {/* Middle Bullets - Scope of Assistance */}
        <div className="my-2 py-1.5 border-y border-[#061e43]/10">
          <span className="text-[9px] font-sans uppercase tracking-wider text-[#061e43]/60 font-bold block mb-1">
            Scope of Assistance:
          </span>
          <ul className="space-y-0.5 text-[10.5px] xl:text-[11px] text-[#061e43]/85 font-medium">
            {(isHovered ? item.bullets : item.bullets.slice(0, 3)).map((bullet, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <CheckCircle2
                  size={11}
                  className="text-[#2e5994] mt-0.5 shrink-0"
                />
                <span>{bullet}</span>
              </li>
            ))}
            {!isHovered && item.bullets.length > 3 && (
              <li className="text-[9.5px] font-sans text-[#2e5994] font-semibold pl-4">
                +{item.bullets.length - 3} additional deliverables
              </li>
            )}
          </ul>
        </div>

        {/* Bottom CTA */}
        <div className={isHovered ? "space-y-2 pt-0.5" : "flex items-center justify-between gap-2 pt-0.5"}>
          <div className="flex flex-wrap gap-1">
            {(isHovered ? item.tags : item.tags.slice(0, 2)).map((tag, i) => (
              <span
                key={i}
                className="px-1.5 py-0.5 rounded-md text-[8.5px] xl:text-[9px] font-sans font-bold bg-[#061e43]/5 text-[#061e43]"
              >
                {tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInquire(item.title);
            }}
            className={`${isHovered ? "w-full py-2" : "py-1.5"} px-3 rounded-xl text-[10.5px] xl:text-[11px] font-bold font-sans transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer shrink-0 ${
              isHovered || isCenterCard
                ? "bg-[#061e43] hover:bg-[#2e5994] text-white shadow-xs"
                : "bg-[#061e43]/5 hover:bg-[#061e43] hover:text-white text-[#061e43]"
            }`}
          >
            <span>Inquire for {item.badge}</span>
            <ArrowRight size={11} className="shrink-0" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ResearchAnalytics() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [layout, setLayout] = useState<LayoutConfig>(() => getLayoutConfig(1280));

  const isHoldingRef = useRef(false);
  const hasHeldRef = useRef(false);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTouchYRef = useRef<number | null>(null);

  useEffect(() => {
    const updateLayout = () => {
      setLayout(getLayoutConfig(window.innerWidth));
    };
    updateLayout();
    window.addEventListener("resize", updateLayout, { passive: true });
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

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

  // Trigger a 0.5-second hold once all 5 cards have fully expanded (progress >= 0.85)
  useEffect(() => {
    if (shouldReduceMotion) return;

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (latest >= 0.85 && latest < 0.995 && !hasHeldRef.current && !isHoldingRef.current) {
        isHoldingRef.current = true;
        hasHeldRef.current = true;
        if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
        holdTimerRef.current = setTimeout(() => {
          isHoldingRef.current = false;
        }, 500);
      } else if (latest < 0.78) {
        hasHeldRef.current = false;
        if (isHoldingRef.current) {
          isHoldingRef.current = false;
          if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
        }
      }
    });

    return () => {
      unsubscribe();
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    };
  }, [scrollYProgress, shouldReduceMotion]);

  // Temporarily pause downward scrolling during the 2-second hold
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (isHoldingRef.current && e.deltaY > 0) {
        e.preventDefault();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      lastTouchYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isHoldingRef.current || lastTouchYRef.current === null) return;
      const currentY = e.touches[0]?.clientY ?? lastTouchYRef.current;
      if (lastTouchYRef.current - currentY > 0) {
        e.preventDefault();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        isHoldingRef.current &&
        (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ")
      ) {
        e.preventDefault();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleInquireResearch = (serviceTitle: string) => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      const briefInput = document.getElementById("brief") as HTMLTextAreaElement | null;
      if (briefInput) {
        briefInput.value = `I am interested in Research & Academic guidance regarding: ${serviceTitle}. Please share publication support details and timeline.`;
        briefInput.focus();
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="research-analytics"
      className={`bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10 overflow-x-clip ${
        shouldReduceMotion ? "py-16" : "h-[240vh]"
      }`}
    >
      <div
        className={
          shouldReduceMotion
            ? "relative"
            : "sticky top-0 h-screen flex flex-col pt-[80px] sm:pt-[84px] pb-6 overflow-x-clip"
        }
      >
        {/* Background Subtle Gradient Blobs */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[radial-gradient(circle,rgba(46,89,148,0.06)_0%,transparent_70%)] rounded-full pointer-events-none" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[radial-gradient(circle,rgba(6,30,67,0.06)_0%,transparent_70%)] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10 my-auto">
          {/* Section Header */}
          <div className="text-center space-y-2 max-w-3xl mx-auto mb-4 sm:mb-6">
            <FadeIn direction="up">
              <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight">
                Research & Analytics
              </h2>
            </FadeIn>

            <FadeIn direction="up" delay={0.1}>
              <p className="text-xs sm:text-sm lg:text-base font-semibold text-[#2e5994] tracking-tight">
                Advancing Research. Supporting Knowledge. Enabling Publication.
              </p>
            </FadeIn>

            <FadeIn direction="up" delay={0.15}>
              <p className="text-[11px] sm:text-xs lg:text-sm text-[#061e43]/80 leading-relaxed font-medium line-clamp-2 sm:line-clamp-none">
                At <strong className="text-[#061e43]">Matt AI Solutions</strong>, our Research & Analytics
                division supports researchers, scholars, academicians, and students throughout their
                academic research and publication journey. We focus on research development, thesis
                support, publication preparation, and guidance for submitting scholarly work to
                recognized international journals and conferences.
              </p>
            </FadeIn>
          </div>

          {/* Interactive Service Showcase */}
          <div className="relative">
            {/* Header for the Showcase */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-3 sm:mb-4 px-1">
              <div>
                <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-wider text-[#2e5994] font-bold">
                  Interactive Service Showcase
                </span>
                <h3 className="text-base sm:text-xl md:text-2xl font-bold text-[#061e43] tracking-tight mt-0.5">
                  Our Research & Academic Services
                </h3>
              </div>

              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-sans text-[#061e43]/70 bg-white px-3 py-1 rounded-full border border-[#061e43]/15 shadow-2xs self-start sm:self-auto">
                <Sparkles size={13} className="text-[#2e5994]" />
                Hover any card to expand
              </span>
            </div>

            {/* Peacock-Feather Rummy Card Fan Stage */}
            <div
              className={`relative w-full overflow-visible ${
                layout.mode === "mobile"
                  ? "h-[315px]"
                  : layout.mode === "tablet"
                  ? "h-[330px]"
                  : "h-[340px] xl:h-[360px]"
              }`}
            >
              {researchServicesData.map((item, idx) => (
                <RummyDeckCard
                  key={item.id}
                  item={item}
                  index={idx}
                  progress={smoothProgress}
                  layout={layout}
                  isHovered={hoveredId === item.id}
                  isCenterCard={idx === 2}
                  shouldReduceMotion={shouldReduceMotion}
                  onHoverStart={() => setHoveredId(item.id)}
                  onHoverEnd={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
                  onToggleTap={() =>
                    setHoveredId((prev) => (prev === item.id ? null : item.id))
                  }
                  onInquire={handleInquireResearch}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResearchAnalytics;

