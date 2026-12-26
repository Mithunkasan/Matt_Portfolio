"use client";

import React, { useState, useMemo, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Icon } from "../common/Icon";

interface SoftwareProject {
  id: number;
  title: string;
  image: string;
  projectType: string;
  client?: string;
  description: string;
  features?: string[];
  technologies?: string[];
  integration?: string;
  website: string;
  scope: "client" | "internal";
}

const softwareProjects: SoftwareProject[] = [
  {
    id: 1,
    title: "Nanjil Varankal",
    image: "/img1.png",
    projectType: "Matrimony Website",
    description:
      "A fully customized matrimony platform through which more than 1,000 users have successfully found their life partners.",
    features: [
      "Complete admin access and management",
      "AI-powered horoscope matching",
      "Online horoscope compatibility checking",
    ],
    technologies: ["Next.js (Frontend)", "Node.js (Backend)"],
    integration:
      "Integrated the Shine API to enable users to check horoscope compatibility online using AI.",
    website: "https://www.nanjilvarankal.com/",
    scope: "client",
  },
  {
    id: 2,
    title: "Fargo Designs",
    image: "/img14.png",
    projectType: "E-commerce Website",
    client: "Kerala-based client",
    description:
      "A fully customized e-commerce website designed for selling women's designer wear and boutique clothing online.",
    features: [
      "Online shopping",
      "Product management",
      "Complete customized e-commerce functionality",
    ],
    website: "https://www.fargodesigns.com/",
    scope: "client",
  },
  {
    id: 3,
    title: "AK The Game Changer",
    image: "/img2.png",
    projectType: "Business Coaching Website",
    description:
      "A customized website for a business coach who conducts conferences and seminars for business owners. Aspiring entrepreneurs can submit enquiries through the website. The admin reviews their eligibility and helps qualified applicants explore franchise and business expansion opportunities.",
    technologies: ["Next.js"],
    website: "https://businessexpansionexpert.akthegamechanger.com/",
    scope: "client",
  },
  {
    id: 4,
    title: "Naisten Siivous",
    image: "/img3.png",
    projectType: "Cleaning Service Booking Platform",
    client: "Finland-based client",
    description:
      "A multi-role cleaning service management platform that allows users to book appointments for sofa cleaning, window cleaning, house cleaning, and other services.",
    features: ["Appointment booking", "Multi-role-based management"],
    technologies: ["Next.js"],
    website: "https://koti-cleaning.vercel.app/",
    scope: "client",
  },
  {
    id: 5,
    title: "Smart Taxi Drivers",
    image: "/img16.png",
    projectType: "Taxi Driver Management Application",
    client: "Finland-based client",
    description:
      "An application designed to manage taxi drivers, monitor their availability, check their working status, and assign jobs efficiently.",
    website: "https://smart-force-taxi.vercel.app/",
    scope: "client",
  },
  {
    id: 6,
    title: "Smart Taxi Exams",
    image: "/img17.png",
    projectType: "Online Examination Platform",
    client: "Finland-based client",
    description:
      "An online examination platform that helps taxi drivers prepare for and complete their driving-related exams. Drivers can practice by taking mock examinations and assess their preparation.",
    website: "https://studentmanagement-ebon.vercel.app/",
    scope: "client",
  },
  {
    id: 7,
    title: "Orange Surgical",
    image: "/img4.png",
    projectType: "B2B & B2C E-commerce Platform",
    client: "A leading surgical equipment company based in Nagercoil",
    description:
      "A fully customized e-commerce platform for selling surgical products, medical supplies, and equipment online.",
    features: [
      "B2B and B2C shopping experiences",
      "Complete admin control",
      "Product management",
      "Customized e-commerce functionality",
    ],
    technologies: ["Next.js"],
    website: "https://orangematt.vercel.app/",
    scope: "client",
  },
  {
    id: 8,
    title: "IST Journals",
    image: "/img5.png",
    projectType: "Scientific Journal Management Platform",
    client: "Libya-based client",
    description:
      "A multi-role scientific journal publishing platform that allows authors to submit research journals for review and publication.",
    features: [
      "Author submissions",
      "Editor and sub-editor management",
      "Reviewer-based evaluation",
      "Journal approval workflows",
      "Publication management",
    ],
    technologies: ["Next.js"],
    website: "https://international-scientific-and-techno.vercel.app/",
    scope: "client",
  },
  {
    id: 9,
    title: "MATT Project Solutions",
    image: "/img6.png",
    projectType: "Project Management Platform",
    client: "Internal company project",
    description:
      "A dynamic project management website that allows clients to monitor the current status and progress of their projects.",
    features: [
      "Project status tracking",
      "Project progress monitoring",
      "Centralized project management",
    ],
    technologies: ["Next.js"],
    website: "https://www.mattprojectsolutions.com/",
    scope: "internal",
  },
  {
    id: 10,
    title: "Matt Courses",
    image: "/img7.png",
    projectType: "Educational & Internship Platform",
    client: "Internal company project",
    description:
      "A platform developed by Matt Engineering Solutions to publish courses, internship opportunities, and special offers for college students.",
    features: [
      "Course publishing",
      "Internship listings",
      "Student-focused educational opportunities",
    ],
    website: "https://courses.mattengineeringsolutions.com/",
    scope: "internal",
  },
  {
    id: 11,
    title: "Matt Scholar Solutions",
    image: "/img15.png",
    projectType: "Scholar Management Platform",
    client: "Internal company project",
    description:
      "A dedicated platform developed to manage and organize scholars and their related academic activities.",
    website: "https://www.mattscholar.com/",
    scope: "internal",
  },
  {
    id: 12,
    title: "Matt Research & Development",
    image: "/img9.png",
    projectType: "Research & Development Platform",
    client: "Internal company project",
    description:
      "The official R&D platform of Matt Engineering Solutions, featuring AI-powered solutions and research tools.",
    features: [
      "AI-powered automatic blog generation using API integration",
      "Scopus Finder, an AI-powered product integrated into the platform",
      "Allows users to check and explore Scopus-related information",
    ],
    technologies: ["MERN Stack"],
    website: "http://mattrd.com/",
    scope: "internal",
  },
  {
    id: 13,
    title: "Matt Engineering Solutions",
    image: "/img10.png",
    projectType: "Corporate Website",
    client: "Internal company project",
    description:
      "The main official website of Matt Engineering Solutions, showcasing the company's services, solutions, capabilities, and business offerings.",
    website: "http://mattengineeringsolutions.com/",
    scope: "internal",
  },
  {
    id: 14,
    title: "Matt AI Solutions",
    image: "/img11.png",
    projectType: "AI Products & Solutions Website",
    client: "Internal company project",
    description:
      "The newly launched AI solutions platform of Matt Engineering Solutions, dedicated to showcasing and presenting the company's AI-powered products and innovative solutions.",
    website: "https://mattaisolutions.com/",
    scope: "internal",
  },
];

const filterTabs: { id: "all" | "client" | "internal"; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "client", label: "Client Platforms" },
  { id: "internal", label: "Internal Products" },
];

export function SoftwareDevelopment() {
  const [activeFilter, setActiveFilter] = useState<"all" | "client" | "internal">("all");
  const shouldReduceMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [maxTranslateX, setMaxTranslateX] = useState(0);
  const isHoldingRef = useRef(false);
  const hasHeldRef = useRef(false);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTouchYRef = useRef<number | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return softwareProjects;
    return softwareProjects.filter((project) => project.scope === activeFilter);
  }, [activeFilter]);

  const measureTrack = useCallback(() => {
    if (!viewportRef.current || !trackRef.current) return;
    const overflow = Math.max(0, trackRef.current.scrollWidth - viewportRef.current.clientWidth);
    setMaxTranslateX(overflow);
  }, []);

  useEffect(() => {
    measureTrack();
    const ro = new ResizeObserver(() => measureTrack());
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measureTrack, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureTrack);
    };
  }, [measureTrack, filteredProjects]);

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

  // Map 0 -> 0.92 of vertical scroll within the section to 0 -> -maxTranslateX,
  // leaving 0.92 -> 1.0 as a clean settle zone at the final card.
  const x = useTransform(smoothProgress, [0, 0.92, 1], [0, -maxTranslateX, -maxTranslateX]);

  // Trigger a 0.5-second hold when the final card becomes fully visible
  useEffect(() => {
    if (shouldReduceMotion || maxTranslateX <= 0) return;

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (latest >= 0.92 && latest < 0.995 && !hasHeldRef.current && !isHoldingRef.current) {
        isHoldingRef.current = true;
        hasHeldRef.current = true;
        if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
        holdTimerRef.current = setTimeout(() => {
          isHoldingRef.current = false;
        }, 500);
      } else if (latest < 0.85) {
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
  }, [scrollYProgress, shouldReduceMotion, maxTranslateX]);

  // Temporarily block downward scroll during the 2-second final-card hold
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
      // Finger moving up = scrolling down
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

  // Reset hold state when filter changes
  const handleFilterChange = (tabId: "all" | "client" | "internal") => {
    hasHeldRef.current = false;
    isHoldingRef.current = false;
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    setActiveFilter(tabId);
  };

  return (
    <section
      ref={sectionRef}
      id="software-development"
      style={
        shouldReduceMotion || maxTranslateX <= 0
          ? undefined
          : { height: `calc(100vh + ${Math.round(maxTranslateX * 1.08)}px)` }
      }
      className="bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10 overflow-x-clip"
    >
      {/* Anchor for tech navigation */}
      <span id="tech" className="absolute top-0 left-0 pointer-events-none" />

      <div
        className={
          shouldReduceMotion
            ? "py-20 relative"
            : "sticky top-0 h-screen flex flex-col justify-center pt-[76px] sm:pt-[80px] xl:pt-[84px] pb-6 overflow-hidden"
        }
      >
        {/* Ambient Architectural Gradients */}
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-[radial-gradient(circle,rgba(59,130,246,0.05)_0%,transparent_70%)] rounded-full pointer-events-none" />
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-[radial-gradient(circle,rgba(99,102,241,0.05)_0%,transparent_70%)] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10 space-y-5 sm:space-y-6">
          {/* Section Header */}
          <div className="max-w-3xl mx-auto text-center space-y-2">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#061e43]/5 border border-[#061e43]/10 text-[11px] font-bold uppercase tracking-[0.18em] text-[#061e43]/75">
              Software Development
            </span>

            <h2 className="text-xl sm:text-2xl lg:text-[1.95rem] font-bold text-[#061e43] tracking-tight leading-snug">
              Delivered Software Platforms & Digital Solutions
            </h2>

            <p className="text-xs sm:text-sm text-[#061e43]/75 leading-relaxed font-normal max-w-2xl mx-auto">
              Explore 14 production web applications, e-commerce ecosystems, enterprise portals, and AI-enabled platforms built by Matt Engineering Solutions for global clients and internal initiatives.
            </p>
          </div>

          {/* Filter Controls */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              const count =
                tab.id === "all"
                  ? softwareProjects.length
                  : softwareProjects.filter((p) => p.scope === tab.id).length;

              return (
                <button
                  key={tab.id}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`relative px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs font-bold transition-colors cursor-pointer focus:outline-none ${
                    isActive
                      ? "text-white"
                      : "text-[#061e43]/75 hover:text-[#061e43] bg-white border border-[#061e43]/15 hover:border-[#061e43]/30"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="softwareFilterPill"
                      className="absolute inset-0 bg-[#061e43] rounded-full -z-10 shadow-xs"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span>{tab.label}</span>
                  <span
                    className={`ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full ${
                      isActive ? "bg-white/20 text-white" : "bg-[#061e43]/5 text-[#061e43]/70"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Horizontal Scroll Viewport (3 cards per row on desktop, 2 on tablet, 1+ peek on mobile) */}
          <div ref={viewportRef} className="w-full overflow-hidden">
            <motion.div
              ref={trackRef}
              style={shouldReduceMotion ? undefined : { x }}
              className={`flex gap-5 sm:gap-6 will-change-transform ${
                shouldReduceMotion ? "flex-wrap" : "flex-nowrap"
              }`}
            >
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="flex-none w-[82%] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] group rounded-2xl bg-white border border-[#061e43]/12 hover:border-[#061e43]/30 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden"
                >
                  {/* Project Image */}
                  <div className="relative h-[165px] sm:h-[180px] xl:h-[200px] w-full overflow-hidden bg-slate-100 border-b border-[#061e43]/10">
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 640px) 82vw, (max-width: 1024px) 48vw, 32vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Card Body: Title, Short Description & Go to Site Button */}
                  <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <h3 className="text-base sm:text-[17px] font-bold text-[#061e43] group-hover:text-blue-700 transition-colors leading-snug line-clamp-1">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#061e43]/75 leading-relaxed font-normal line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="w-full px-3.5 py-2 rounded-xl bg-[#061e43] hover:bg-[#082a5e] text-white text-xs font-bold tracking-wide transition-colors flex items-center justify-center gap-1.5 shadow-2xs"
                    >
                      <span>Go to Site</span>
                      <Icon name="ArrowUpRight" className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
