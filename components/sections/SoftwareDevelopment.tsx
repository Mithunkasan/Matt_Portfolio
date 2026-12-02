"use client";

import React from "react";
import { FadeIn } from "../animations/FadeIn";
import { Icon } from "../common/Icon";
import { GlassCard } from "../cards/GlassCard";
import { motion } from "framer-motion";

// Technical Expertise Capabilities
interface Capability {
  id: string;
  title: string;
  shortDesc: string;
  icon: string;
  techs: string[];
  deliverables: string[];
}

const technicalCapabilities: Capability[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    shortDesc: "Responsive, accessible, and high-performance interfaces using React.js and Next.js.",
    icon: "Globe",
    techs: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
    deliverables: ["Server-Side Rendering (SSR)", "Core Web Vitals Optimization", "Accessible WCAG 2.1 UI"]
  },
  {
    id: "backend",
    title: "Backend Engineering",
    shortDesc: "Robust server-side applications, RESTful APIs, and business logic using Node.js and Express.js.",
    icon: "Cpu",
    techs: ["Node.js", "Express.js", "RESTful APIs", "JWT / OAuth"],
    deliverables: ["High-Throughput Routing", "Event-Driven Processing", "Enterprise Middleware Security"]
  },
  {
    id: "database",
    title: "Database Engineering",
    shortDesc: "Relational database architecture, data modeling, and efficient data management using PostgreSQL.",
    icon: "Database",
    techs: ["PostgreSQL", "Data Modeling", "ACID Transactions", "Indexing"],
    deliverables: ["Normalized Schema Architecture", "Query Optimization & Tuning", "Connection Pooling & Backups"]
  },
  {
    id: "fullstack",
    title: "Full-Stack Development",
    shortDesc: "End-to-end application development integrating frontend, backend, and database systems.",
    icon: "Layers",
    techs: ["End-to-End Type Safety", "Unified Data Layers", "Full Lifecycle"],
    deliverables: ["Seamless UI-to-DB Integration", "Zero-Drift API Contracts", "Rapid Agile Sprint Cycles"]
  },
  {
    id: "integration",
    title: "API & System Integration",
    shortDesc: "Connecting applications with external services and third-party platforms.",
    icon: "Link2",
    techs: ["Webhooks", "Third-Party SDKs", "Multi-Channel Connectors"],
    deliverables: ["Payment & Gateway Pipelines", "Meta / Google / WhatsApp APIs", "Secure Event Webhooks"]
  },
  {
    id: "architecture",
    title: "Application Architecture",
    shortDesc: "Building scalable, modular, and maintainable software systems.",
    icon: "Shield",
    techs: ["Modular System Blueprints", "Clean Code Architecture", "SLA 99.9%"],
    deliverables: ["Fault-Tolerant System Design", "Decoupled Service Layers", "Enterprise Cloud Readiness"]
  }
];

// Core Technology Stack
interface TechItem {
  name: string;
  role: string;
  version: string;
  description: string;
  iconSvg: React.ReactNode;
}

const coreTechStack: TechItem[] = [
  {
    name: "React.js",
    role: "Component Architecture & Interactive UIs",
    version: "v19.x",
    description: "Declarative, component-based user interface engineering with modern state primitives, hooks, and virtual DOM efficiency.",
    iconSvg: (
      <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-8 h-8 fill-cyan-400">
        <circle cx="0" cy="0" r="2.05" fill="#00d8ff" />
        <g stroke="#00d8ff" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    )
  },
  {
    name: "Next.js",
    role: "Full-Stack Framework & Server Components",
    version: "v16.x App Router",
    description: "Production-ready server-side rendering (SSR), static site generation, API routes, and edge runtime optimization.",
    iconSvg: (
      <svg viewBox="0 0 180 180" className="w-8 h-8 fill-current text-[#061e43]">
        <mask height="180" id="next-mask" maskUnits="userSpaceOnUse" width="180" x="0" y="0" style={{ maskType: "alpha" }}>
          <circle cx="90" cy="90" fill="black" r="90" />
        </mask>
        <g mask="url(#next-mask)">
          <circle cx="90" cy="90" data-circle="true" fill="currentColor" r="90" />
          <path d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z" fill="white" />
          <rect fill="white" height="72" width="12" x="115" y="54" />
        </g>
      </svg>
    )
  },
  {
    name: "Node.js",
    role: "Event-Driven Asynchronous Server Runtime",
    version: "LTS Enterprise",
    description: "High-performance JavaScript runtime built on Chrome's V8 engine, executing asynchronous non-blocking I/O operations.",
    iconSvg: (
      <svg viewBox="0 0 256 256" className="w-8 h-8 fill-emerald-600">
        <path d="M128 12.35l96 55.42v110.86l-96 55.43-96-55.43V67.77l96-55.42zm79.16 62.48L128 29.35 48.84 74.83v91.07l79.16 45.48 79.16-45.48V74.83z" fill="#339933" />
        <path d="M128 44.5L62.77 82v76.7L128 196.2l65.23-37.5V82L128 44.5z" fill="#66cc33" opacity="0.3" />
        <path d="M128 72l39 22.5v45L128 162l-39-22.5v-45L128 72z" fill="#339933" />
      </svg>
    )
  },
  {
    name: "Express.js",
    role: "Robust Server-Side RESTful API Architecture",
    version: "Production Standard",
    description: "Fast, unopinionated, minimalist web framework providing a robust suite of HTTP utility methods and middleware routing.",
    iconSvg: (
      <svg viewBox="0 0 100 100" className="w-8 h-8 fill-current text-[#061e43]">
        <circle cx="50" cy="50" r="46" fill="#061e43" opacity="0.08" />
        <text x="50" y="58" fontSize="28" fontWeight="bold" fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif" textAnchor="middle" fill="#061e43">
          ex
        </text>
      </svg>
    )
  },
  {
    name: "PostgreSQL",
    role: "Relational Database & ACID Data Modeling",
    version: "v16.x Relational",
    description: "Advanced open-source relational database supporting complex SQL queries, foreign key constraints, JSONB, and transaction integrity.",
    iconSvg: (
      <svg viewBox="0 0 100 100" className="w-8 h-8">
        <circle cx="50" cy="50" r="44" fill="#336791" opacity="0.12" />
        <path
          d="M50 20c-16.5 0-30 13.5-30 30 0 11.2 6.1 21 15.2 26.2l4.8-8.2C34.2 64.5 30 57.7 30 50c0-11 9-20 20-20s20 9 20 20c0 7.7-4.2 14.5-10 18l4.8 8.2c9.1-5.2 15.2-15 15.2-26.2 0-16.5-13.5-30-30-30z"
          fill="#336791"
        />
        <circle cx="50" cy="50" r="10" fill="#336791" />
      </svg>
    )
  }
];

// Featured Project: Matt Digital Marketing (DMM) 10 Capabilities
const dmmCapabilities: { id: number; title: string; desc: string; icon: string }[] = [
  {
    id: 1,
    title: "AI 30-Day Strategy Generation",
    desc: "AI-powered personalized 30-day marketing strategy generation tailored to business goals.",
    icon: "Sparkles"
  },
  {
    id: 2,
    title: "5-Step Onboarding & Profiling",
    desc: "Seamless five-step business onboarding and comprehensive target audience profiling.",
    icon: "Users"
  },
  {
    id: 3,
    title: "Interactive Task Dashboard",
    desc: "Interactive marketing dashboard with automated daily execution tasks and progress tracking.",
    icon: "LayoutDashboard"
  },
  {
    id: 4,
    title: "Ad Copy & Creative Suggestions",
    desc: "Ready-to-use advertising copy, visual creative recommendations, and conversion prompts.",
    icon: "Palette"
  },
  {
    id: 5,
    title: "Lead & Revenue Tracking",
    desc: "Comprehensive tracking of customer inquiries, lead generation, sales, and attributed revenue.",
    icon: "CheckCircle"
  },
  {
    id: 6,
    title: "Marketing KPI Analytics",
    desc: "Deep real-time performance analytics measuring Click-Through Rate (CTR), CPL, and ROAS.",
    icon: "Cpu"
  },
  {
    id: 7,
    title: "Multi-Channel Platform Support",
    desc: "Unified campaign execution across Meta, Google, WhatsApp, YouTube, and LinkedIn.",
    icon: "Globe"
  },
  {
    id: 8,
    title: "Flexible Tiered Subscriptions",
    desc: "Scalable subscription tiers offering customized Starter, Growth, and Agency plan quotas.",
    icon: "Shield"
  },
  {
    id: 9,
    title: "Central Administrative Portal",
    desc: "Administrative control center for multi-tenant user management, billing, and system limits.",
    icon: "Settings"
  },
  {
    id: 10,
    title: "Automated PDF Strategy Reports",
    desc: "One-click generation of professional PDF marketing plans and executive performance reports.",
    icon: "Terminal"
  }
];

// Engineering Approach (7 Pillars)
const engineeringPillars: { step: number; title: string; desc: string; icon: string }[] = [
  {
    step: 1,
    title: "Requirement Analysis & Technical Planning",
    desc: "Collaborating with stakeholders to translate business goals into precise functional specifications and technological architecture blueprints.",
    icon: "Briefcase"
  },
  {
    step: 2,
    title: "Scalable Application Architecture",
    desc: "Designing modular, resilient software foundations structured for high availability, minimal latency, and horizontal scalability.",
    icon: "Layers"
  },
  {
    step: 3,
    title: "User-Centric Interface Development",
    desc: "Crafting intuitive, responsive, and accessible user journeys using React.js and Next.js with meticulous attention to UI/UX ergonomics.",
    icon: "Palette"
  },
  {
    step: 4,
    title: "Reliable Backend & Database Engineering",
    desc: "Architecting robust Node.js / Express microservices paired with optimized PostgreSQL schemas enforcing relational ACID integrity.",
    icon: "Database"
  },
  {
    step: 5,
    title: "API Integration & System Connectivity",
    desc: "Seamlessly connecting platforms with third-party APIs, real-time messaging, secure webhooks, and multi-channel marketing channels.",
    icon: "Link2"
  },
  {
    step: 6,
    title: "Performance Optimization & Quality Assurance",
    desc: "Conducting rigorous automated testing, query tuning, security audits, and Core Web Vitals profiling for peak operational speed.",
    icon: "ShieldCheck"
  },
  {
    step: 7,
    title: "Deployment, Maintenance & Continuous Improvement",
    desc: "Implementing zero-downtime CI/CD pipelines, proactive cloud monitoring, security patching, and iterative feature scaling.",
    icon: "Cloud"
  }
];

export function SoftwareDevelopment() {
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

      <div className="max-w-7xl mx-auto px-6 space-y-24">
        {/* ========================================================================= */}
        {/* SECTION 1: Software Development – Company Overview                        */}
        {/* ========================================================================= */}
        <div className="space-y-8">
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <FadeIn direction="up">
              <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight leading-snug">
                Engineering Digital Solutions Through Innovation and Technology
              </h2>
            </FadeIn>

            <FadeIn direction="up" delay={0.2}>
              <p className="text-sm sm:text-[15px] text-[#061e43]/80 leading-relaxed font-normal pt-1 max-w-2xl mx-auto">
                At <span className="font-semibold text-[#061e43]">Matt AI Solutions</span>, our software development team specializes in designing, engineering, and delivering scalable, secure, and high-performance digital solutions. We transform complex business requirements into reliable software products through modern engineering practices, robust application architecture, and user-focused development.
              </p>
            </FadeIn>

            <FadeIn direction="up" delay={0.3}>
              <p className="text-xs sm:text-sm text-[#061e43]/70 leading-relaxed font-normal max-w-2xl mx-auto">
                Our team works across the full software development lifecycle, including frontend engineering, backend architecture, database management, API integration, application development, and deployment. We focus on building maintainable, performance-driven applications that streamline business operations and support long-term digital transformation.
              </p>
            </FadeIn>
          </div>

          {/* Senior Engineering Value Highlights Grid */}
          <FadeIn direction="up" delay={0.4}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto pt-4">
              <div className="p-4 rounded-2xl bg-white border border-[#061e43]/10 shadow-2xs flex flex-col items-center text-center space-y-1">
                <span className="text-base sm:text-lg font-bold text-[#061e43]">Full-Lifecycle</span>
                <span className="text-xs font-semibold text-[#061e43]/60 uppercase tracking-wider">Concept to Cloud</span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#061e43]/10 shadow-2xs flex flex-col items-center text-center space-y-1">
                <span className="text-base sm:text-lg font-bold text-[#061e43]">TypeScript</span>
                <span className="text-xs font-semibold text-[#061e43]/60 uppercase tracking-wider">Strict Type Integrity</span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#061e43]/10 shadow-2xs flex flex-col items-center text-center space-y-1">
                <span className="text-base sm:text-lg font-bold text-[#061e43]">ACID Guard</span>
                <span className="text-xs font-semibold text-[#061e43]/60 uppercase tracking-wider">PostgreSQL Reliability</span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#061e43]/10 shadow-2xs flex flex-col items-center text-center space-y-1">
                <span className="text-base sm:text-lg font-bold text-[#061e43]">99.9% Uptime</span>
                <span className="text-xs font-semibold text-[#061e43]/60 uppercase tracking-wider">Enterprise Architecture</span>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* ========================================================================= */}
        {/* SECTION 2: Our Technical Expertise                                        */}
        {/* ========================================================================= */}
        <div className="space-y-10">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <FadeIn direction="up">
              <div className="inline-flex flex-col items-center group cursor-pointer">
                <span className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[#061e43]/60 transition-colors duration-300 group-hover:text-blue-600">
                  Core Engineering Capabilities
                </span>
                <motion.h3
                  whileHover={{ scale: 1.03, y: -2 }}
                  transition={{ type: "spring", stiffness: 350, damping: 20 }}
                  className="text-xl sm:text-2xl font-bold text-[#061e43] tracking-tight mt-1 transition-colors duration-300 group-hover:text-[#082a5e]"
                >
                  Our Technical Expertise
                </motion.h3>
                <span className="h-0.5 w-0 group-hover:w-16 bg-blue-600 rounded-full transition-all duration-300 mt-1.5" />
              </div>
              <p className="text-sm text-[#061e43]/70 font-medium">
                Comprehensive software development services covering modern application architecture, reactive user interfaces, and resilient backend systems.
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {technicalCapabilities.map((cap, idx) => (
              <FadeIn key={cap.id} direction="up" delay={0.08 * idx} className="h-full">
                <div
                  className="h-full p-6 rounded-3xl border border-[#061e43]/10 bg-white/80 hover:bg-white hover:border-[#061e43]/20 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 focus:outline-none"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 bg-[#061e43] text-white group-hover:scale-105 shadow-2xs">
                      <Icon name={cap.icon} className="w-6 h-6" />
                    </div>

                      <div className="space-y-2">
                        <h4 className="text-lg font-bold text-[#061e43] group-hover:text-blue-700 transition-colors duration-200">
                          {cap.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#061e43]/75 leading-relaxed font-medium">
                          {cap.shortDesc}
                        </p>
                      </div>

                      {/* Technical Deliverables */}
                      <div className="pt-2 border-t border-[#061e43]/5 space-y-1.5">
                        {cap.deliverables.map((item, dIdx) => (
                          <div key={dIdx} className="flex items-center gap-2 text-[11px] text-[#061e43]/70 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tech Pills */}
                    <div className="mt-6 pt-4 border-t border-[#061e43]/10 flex flex-wrap gap-1.5">
                      {cap.techs.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-0.5 rounded-lg bg-[#061e43]/5 text-[10px] font-sans font-bold text-[#061e43]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SECTION 3: Technology Stack (Clean Visual Logo Layout)                    */}
        {/* ========================================================================= */}
        <div className="space-y-10">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <FadeIn direction="up">
              <h3 className="text-xl sm:text-2xl font-bold text-[#061e43] tracking-tight">
                Standardized Production Stack
              </h3>
              <p className="text-sm text-[#061e43]/75 font-medium mt-2">
                Our core development ecosystem built on industry-standard, high-performance open technologies.
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 max-w-6xl mx-auto">
            {coreTechStack.map((tech, idx) => (
              <FadeIn key={tech.name} direction="up" delay={0.1 + idx * 0.08} className="h-full">
                <GlassCard
                  glow
                  glowColor="default"
                  hoverEffect="lift"
                  className="p-5 border-[#061e43]/15 bg-white/90 shadow-2xs hover:shadow-md flex flex-col h-full group cursor-default rounded-3xl"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-14 h-14 rounded-2xl bg-[#061e43]/5 border border-[#061e43]/10 flex items-center justify-center p-2.5 transition-transform duration-300 group-hover:scale-110">
                        {tech.iconSvg}
                      </div>
                      <span className="text-[10px] font-sans font-bold px-2 py-0.5 rounded-full bg-[#061e43]/5 text-[#061e43]/70">
                        {tech.version}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-base font-bold text-[#061e43]">
                        {tech.name}
                      </h4>
                      <p className="text-[11px] font-sans font-semibold text-blue-700">
                        {tech.role}
                      </p>
                    </div>

                    <p className="text-xs text-[#061e43]/70 leading-relaxed font-medium">
                      {tech.description}
                    </p>
                  </div>
                </GlassCard>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SECTION 4: Featured Project – Matt Digital Marketing (DMM)                 */}
        {/* ========================================================================= */}
        <div className="space-y-8">
          <FadeIn direction="up">
            <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#061e43] via-[#082a5e] to-[#041633] text-white shadow-2xl relative overflow-hidden border border-white/10">
              {/* Subtle background matrix accent */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
              <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />

              <div className="relative z-10 space-y-10">
                {/* Project Header Info */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/15 pb-8">
                  <div className="space-y-3 max-w-2xl">
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
                      Matt Digital Marketing (DMM)
                    </h3>

                    <p className="text-xs sm:text-sm font-sans text-slate-300 font-semibold tracking-wide">
                      Architected & Engineered by Matt AI Solutions
                    </p>
                  </div>

                  {/* Technology Stack Badges */}
                  <div className="flex flex-col gap-2 self-start lg:self-center">
                    <span className="text-[10px] font-sans text-slate-300 uppercase tracking-widest font-bold">
                      Platform Tech Stack:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {["React.js", "Next.js", "Node.js", "Express.js", "PostgreSQL"].map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-xs font-sans font-bold text-white shadow-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Project Description Narrative */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
                    <p>
                      <strong className="text-white font-semibold">Matt Digital Marketing (DMM)</strong> is an intelligent digital marketing platform developed by <strong className="text-white font-semibold">Matt AI Solutions</strong>. It helps businesses plan, organize, execute, and optimize their marketing activities through AI-powered strategy generation and centralized campaign management.
                    </p>
                    <p>
                      The platform transforms business information, marketing budgets, target audiences, and business objectives into personalized 30-day marketing execution plans. It combines campaign management, lead tracking, performance analytics, and automated reporting within a unified business growth platform.
                    </p>
                  </div>

                  {/* High-Fidelity Architectural Live Metric Card */}
                  <div className="lg:col-span-5 bg-white/5 border border-white/15 backdrop-blur-md rounded-2xl p-5 space-y-4 shadow-xl">
                    <div className="flex items-center justify-end border-b border-white/10 pb-3">
                      <span className="text-[10px] font-sans text-slate-400">
                        30-Day Automated Sprints
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                        <span className="block text-base font-bold text-white">4.8%</span>
                        <span className="text-[10px] font-sans text-slate-300 uppercase">Avg. CTR</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                        <span className="block text-base font-bold text-white">$12.40</span>
                        <span className="text-[10px] font-sans text-slate-300 uppercase">Target CPL</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                        <span className="block text-base font-bold text-white">4.2x</span>
                        <span className="text-[10px] font-sans text-slate-300 uppercase">Attributed ROAS</span>
                      </div>
                    </div>

                    <div className="pt-1">
                      <span className="block text-[10px] font-sans text-slate-400 uppercase tracking-wider mb-2">
                        Integrated Channels:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {["Meta Ads", "Google Ads", "WhatsApp CRM", "YouTube", "LinkedIn"].map((ch) => (
                          <span key={ch} className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-sans text-slate-200">
                            {ch}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Key Product Capabilities - 10 Structured Items */}
                <div className="space-y-4 pt-4">
                  <div className="flex items-center justify-between border-b border-white/15 pb-3">
                    <h4 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                      <Icon name="CheckCircle" className="w-5 h-5 text-emerald-400" />
                      Key Product Capabilities
                    </h4>
                    <span className="text-xs font-sans text-slate-300">
                      10 Enterprise Features
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {dmmCapabilities.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 rounded-xl bg-white/[0.06] border border-white/10 hover:border-white/25 hover:bg-white/[0.09] transition-colors flex items-start gap-3.5"
                      >
                        <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0 border border-blue-400/30 text-xs font-sans font-bold">
                          {item.id}
                        </div>
                        <div className="space-y-0.5">
                          <h5 className="text-sm font-bold text-white">
                            {item.title}
                          </h5>
                          <p className="text-xs text-slate-300 leading-relaxed font-normal">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* ========================================================================= */}
        {/* SECTION 5: Engineering Approach                                            */}
        {/* ========================================================================= */}
        <div className="space-y-12">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <FadeIn direction="up">
              <h3 className="text-xl sm:text-2xl font-bold text-[#061e43] tracking-tight">
                Our Engineering Approach
              </h3>
              <p className="text-sm text-[#061e43]/75 font-medium mt-2">
                Our disciplined software development lifecycle is structured to deliver dependable, high-performing digital systems with transparency and speed.
              </p>
            </FadeIn>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {engineeringPillars.map((pillar, idx) => (
              <FadeIn key={pillar.step} direction="up" delay={0.06 * idx} className="h-full">
                <div className="p-6 rounded-3xl bg-white border border-[#061e43]/10 hover:border-[#061e43]/30 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between h-full group">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#061e43]/5 border border-[#061e43]/10 flex items-center justify-center text-[#061e43] group-hover:bg-[#061e43] group-hover:text-white transition-colors">
                      <Icon name={pillar.icon} className="w-5 h-5" />
                    </div>

                    <h4 className="text-base font-bold text-[#061e43] leading-snug">
                      {pillar.title}
                    </h4>

                    <p className="text-xs text-[#061e43]/70 leading-relaxed font-medium">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SECTION 6: Closing Statement                                              */}
        {/* ========================================================================= */}
        <FadeIn direction="up">
          <div className="p-10 sm:p-14 rounded-3xl bg-white border border-[#061e43]/15 shadow-lg relative overflow-hidden text-center max-w-4xl mx-auto space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-[#061e43] text-white flex items-center justify-center mx-auto shadow-md">
              <Icon name="Sparkles" className="w-7 h-7" />
            </div>

            <div className="space-y-3">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#061e43] tracking-tight">
                Building Technology That Moves Businesses Forward.
              </h3>
              <p className="text-sm sm:text-base text-[#061e43]/80 leading-relaxed font-medium max-w-2xl mx-auto">
                At <span className="font-bold text-[#061e43]">Matt AI Solutions</span>, we combine engineering expertise, modern technology, and strategic thinking to develop digital products that solve real-world business challenges.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#contact"
                className="px-7 py-3 rounded-xl bg-[#061e43] hover:bg-[#082a5e] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Initiate Technical Consultation</span>
                <Icon name="ArrowRight" className="w-4 h-4" />
              </a>
              <a
                href="#about"
                className="px-6 py-3 rounded-xl bg-white hover:bg-slate-50 border border-[#061e43]/15 text-[#061e43] text-xs font-bold uppercase tracking-wider transition-all shadow-2xs inline-flex items-center gap-2"
              >
                <span>Learn More About Us</span>
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

