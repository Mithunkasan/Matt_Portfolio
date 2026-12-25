"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FadeIn } from "../animations/FadeIn";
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

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return softwareProjects;
    return softwareProjects.filter((project) => project.scope === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="software-development"
      className="py-24 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10 overflow-hidden"
    >
      {/* Anchor for tech navigation */}
      <span id="tech" className="absolute -top-24 left-0 pointer-events-none" />

      {/* Ambient Architectural Gradients */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-blue-500/[0.04] blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-indigo-500/[0.04] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <FadeIn direction="up">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#061e43]/5 border border-[#061e43]/10 text-[11px] font-bold uppercase tracking-[0.18em] text-[#061e43]/75">
              Software Development
            </span>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-bold text-[#061e43] tracking-tight leading-snug">
              Delivered Software Platforms & Digital Solutions
            </h2>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <p className="text-xs sm:text-sm text-[#061e43]/75 leading-relaxed font-normal max-w-2xl mx-auto">
              Explore 14 production web applications, e-commerce ecosystems, enterprise portals, and AI-enabled platforms built by Matt Engineering Solutions for global clients and internal initiatives.
            </p>
          </FadeIn>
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
                onClick={() => setActiveFilter(tab.id)}
                className={`relative px-4 sm:px-5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer focus:outline-none ${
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

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.45,
                delay: Math.min((idx % 3) * 0.08, 0.24),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group rounded-3xl bg-white border border-[#061e43]/12 hover:border-[#061e43]/30 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col overflow-hidden"
            >
              {/* Project Preview Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-[#061e43]/10">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030f23]/65 via-transparent to-transparent pointer-events-none" />

                {/* Top Badge */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-[#061e43] shadow-xs">
                    {project.projectType}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-[#061e43]/85 text-white text-[10px] font-bold flex items-center justify-center backdrop-blur-md">
                    {String(project.id).padStart(2, "0")}
                  </span>
                </div>

                {project.client && (
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#030f23]/75 backdrop-blur-md text-[11px] font-medium text-white/95 border border-white/15">
                      <Icon name="Briefcase" className="w-3 h-3 text-blue-300 shrink-0" />
                      <span className="truncate">{project.client}</span>
                    </span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow justify-between space-y-5">
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-[#061e43] group-hover:text-blue-700 transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} website`}
                      className="w-8 h-8 rounded-full bg-[#061e43]/5 hover:bg-[#061e43] text-[#061e43] hover:text-white flex items-center justify-center transition-colors shrink-0"
                    >
                      <Icon name="ArrowUpRight" className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#061e43]/75 leading-relaxed font-normal">
                    {project.description}
                  </p>

                  {project.integration && (
                    <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200/70 text-[11px] text-[#061e43]/85 leading-relaxed">
                      <span className="font-bold text-[#061e43]">Integration: </span>
                      {project.integration}
                    </div>
                  )}

                  {project.features && project.features.length > 0 && (
                    <div className="pt-2 border-t border-[#061e43]/10 space-y-1.5">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#061e43]/55">
                        Key Features
                      </span>
                      <ul className="space-y-1">
                        {project.features.map((feature, fIdx) => (
                          <li
                            key={fIdx}
                            className="flex items-start gap-2 text-[11.5px] text-[#061e43]/80 font-medium leading-snug"
                          >
                            <Icon
                              name="CheckCircle2"
                              className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Footer: Tech Stack & Website Link */}
                <div className="pt-4 border-t border-[#061e43]/10 space-y-3">
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-lg bg-[#061e43]/5 border border-[#061e43]/10 text-[10px] font-bold text-[#061e43]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#061e43] hover:bg-[#082a5e] text-white text-xs font-bold tracking-wide transition-all flex items-center justify-center gap-2 shadow-2xs hover:shadow-md"
                  >
                    <span>Visit Website</span>
                    <Icon name="ArrowUpRight" className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
