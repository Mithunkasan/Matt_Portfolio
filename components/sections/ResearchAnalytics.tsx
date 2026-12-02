"use client";

import React, { useState } from "react";
import { FadeIn } from "../animations/FadeIn";
import { SkewedCarousel, SkewedCarouselItem } from "../ui/skewed-carousel";
import {
  FileText,
  Award,
  SearchCheck,
  GraduationCap,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Compass,
  Code2,
  FileCheck2,
  Send,
  Building2,
  Layers,
} from "lucide-react";

const researchServicesData: SkewedCarouselItem[] = [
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

const researchApproach = [
  {
    step: "01",
    title: "Research Planning",
    desc: "Understanding research objectives, identifying relevant topics, and defining the research direction with clear academic boundaries.",
    icon: Compass,
    accent: "bg-blue-500/10 text-[#061e43]",
  },
  {
    step: "02",
    title: "Research Development",
    desc: "Supporting literature reviews, research methodology, data analysis, experimental validation, and manuscript development.",
    icon: Code2,
    accent: "bg-[#2e5994]/10 text-[#2e5994]",
  },
  {
    step: "03",
    title: "Quality & Formatting",
    desc: "Improving manuscript structure, academic presentation, rigorous references, mathematical rigor, and journal-specific formatting.",
    icon: FileCheck2,
    accent: "bg-emerald-500/10 text-emerald-700",
  },
  {
    step: "04",
    title: "Publication Guidance",
    desc: "Helping researchers identify suitable journals, understand submission requirements, and prepare manuscripts for successful peer review.",
    icon: Send,
    accent: "bg-[#061e43]/10 text-[#061e43]",
  },
];

const publisherNetwork = [
  { name: "Springer Nature", badge: "Publisher" },
  { name: "Elsevier", badge: "Publisher" },
  { name: "Wiley", badge: "Publisher" },
  { name: "Taylor & Francis", badge: "Publisher" },
  { name: "SAGE Publishing", badge: "Publisher" },
  { name: "MDPI", badge: "Publisher" },
  { name: "Emerald Publishing", badge: "Publisher" },
  { name: "IEEE", badge: "Platform & Conference" },
  { name: "Scopus", badge: "Indexing Database" },
  { name: "SCIE", badge: "Indexing Database" },
];

export function ResearchAnalytics() {
  const [selectedService, setSelectedService] = useState<string>("paper-dev");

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
      id="research-analytics"
      className="py-14 sm:py-18 lg:py-20 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10 overflow-hidden"
    >
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#2e5994]/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#061e43]/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header - Viewport optimized spacing */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-8 sm:mb-10">
          <FadeIn direction="up">
            <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight">
              Research & Analytics
            </h2>
          </FadeIn>

          <FadeIn direction="up" delay={0.15}>
            <p className="text-sm sm:text-base font-semibold text-[#2e5994] tracking-tight">
              Advancing Research. Supporting Knowledge. Enabling Publication.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <p className="text-xs sm:text-sm text-[#061e43]/80 leading-relaxed font-medium">
              At <strong className="text-[#061e43]">Matt AI Solutions</strong>, our Research & Analytics
              division supports researchers, scholars, academicians, and students throughout their
              academic research and publication journey. We focus on research development, thesis
              support, publication preparation, and guidance for submitting scholarly work to
              recognized international journals and conferences.
            </p>
          </FadeIn>
        </div>

        {/* Feature Component: Skewed Carousel with Tilting 3D Cards */}
        <div className="relative mb-14 sm:mb-16 pt-2">
          {/* Header for the Showcase */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8 px-2">
            <div>
              <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-wider text-[#2e5994] font-bold">
                Interactive Service Showcase
              </span>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#061e43] tracking-tight mt-0.5">
                Our Research & Academic Services
              </h3>
            </div>
            
            <span className="inline-flex items-center gap-1.5 text-xs font-sans text-[#061e43]/70 bg-white px-3.5 py-1.5 rounded-full border border-[#061e43]/15 shadow-2xs self-start sm:self-auto">
              <Sparkles size={13} className="text-[#2e5994]" />
              3D Tilt Carousel
            </span>
          </div>

          <SkewedCarousel
            items={researchServicesData}
            perspective={1200}
            tiltAngle={16}
            skewAngle={-2.5}
            spread={270}
            cardWidth={380}
            cardHeight={440}
            showNavigation={true}
            showDots={true}
            autoplay={false}
            onIndexChange={(index) => {
              if (researchServicesData[index]) {
                setSelectedService(String(researchServicesData[index].id));
              }
            }}
            onCardClick={(item) => setSelectedService(String(item.id))}
            renderItem={(item, _, isActive) => (
              <div
                className={`w-full h-full rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 relative overflow-hidden select-none ${
                  isActive
                    ? "bg-white border-2 border-[#061e43]/30 shadow-[0_22px_55px_rgba(6,30,67,0.18)] ring-1 ring-[#061e43]/15"
                    : "bg-white/94 border border-[#061e43]/10 shadow-[0_10px_25px_rgba(6,30,67,0.06)] hover:border-[#061e43]/25 cursor-pointer backdrop-blur-md"
                }`}
              >
                {/* Active Indicator Top Accent */}
                {isActive && (
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#061e43] via-[#2e5994] to-[#061e43]" />
                )}

                {/* Top Section */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-sans uppercase tracking-wider font-bold bg-[#061e43]/5 text-[#061e43] border border-[#061e43]/10">
                      {item.badge}
                    </span>
                    <div className="w-8 h-8 rounded-xl bg-[#061e43]/5 border border-[#061e43]/10 flex items-center justify-center text-[#2e5994]">
                      {item.icon}
                    </div>
                  </div>

                  <p className="text-[10px] font-sans font-semibold uppercase tracking-wider text-[#2e5994] mb-1">
                    {item.subtitle}
                  </p>

                  <h3 className="text-base sm:text-lg font-bold text-[#061e43] tracking-tight leading-snug line-clamp-1">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#061e43]/75 mt-1.5 line-clamp-2 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>

                {/* Middle Bullets - Scope of Assistance */}
                <div className="my-2.5 py-2.5 border-y border-[#061e43]/10">
                  <span className="text-[9.5px] font-sans uppercase tracking-wider text-[#061e43]/60 font-bold block mb-1.5">
                    Scope of Assistance:
                  </span>
                  <ul className="space-y-1.5 text-xs text-[#061e43]/85 font-medium">
                    {item.bullets?.slice(0, 3).map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2
                          size={13}
                          className="text-[#2e5994] mt-0.5 shrink-0"
                        />
                        <span className="line-clamp-1">{bullet}</span>
                      </li>
                    ))}
                    {item.bullets && item.bullets.length > 3 && (
                      <li className="text-[10px] font-sans text-[#2e5994] font-semibold pl-5">
                        +{item.bullets.length - 3} additional key deliverables
                      </li>
                    )}
                  </ul>
                </div>

                {/* Bottom CTA */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {item.tags?.slice(0, 3).map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md text-[9px] font-sans font-bold bg-[#061e43]/5 text-[#061e43]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleInquireResearch(item.title);
                    }}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold font-sans transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer ${
                      isActive
                        ? "bg-[#061e43] hover:bg-[#2e5994] text-white shadow-xs"
                        : "bg-[#061e43]/5 hover:bg-[#061e43] hover:text-white text-[#061e43]"
                    }`}
                  >
                    <span>Inquire for {item.badge}</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            )}
          />
        </div>

        {/* Our Research Approach Section (01 - 04) */}
        <div className="mb-14 sm:mb-16">
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#061e43]/15 bg-[#061e43]/5 text-[10px] font-sans uppercase tracking-[0.2em] font-bold text-[#061e43]">
              Systematic Methodology
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-[#061e43] tracking-tight">
              Our Research Approach
            </h3>
            <p className="text-xs sm:text-sm text-[#061e43]/75 font-medium">
              A structured, quality-focused 4-phase lifecycle bridging conceptual ideas with
              established academic publishing benchmarks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {researchApproach.map((stage, idx) => {
              const IconComp = stage.icon;
              return (
                <FadeIn key={stage.step} direction="up" delay={idx * 0.1}>
                  <div className="h-full rounded-2xl bg-white border border-[#061e43]/10 p-6 flex flex-col justify-between hover:border-[#061e43]/30 hover:shadow-lg transition-all duration-300 shadow-2xs group">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-2xl font-bold font-sans text-[#061e43]/25 group-hover:text-[#2e5994] transition-colors">
                          {stage.step}
                        </span>
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center ${stage.accent}`}
                        >
                          <IconComp size={18} />
                        </div>
                      </div>
                      <h4 className="text-base font-bold text-[#061e43] mb-2 tracking-tight">
                        {stage.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#061e43]/75 leading-relaxed font-medium">
                        {stage.desc}
                      </p>
                    </div>

                    <div className="mt-6 pt-3 border-t border-[#061e43]/10 flex items-center justify-between text-[10px] font-sans font-bold text-[#2e5994]">
                      <span>Phase {stage.step} of 04</span>
                      <ArrowRight
                        size={12}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>

        {/* Global Publisher & Indexing Ecosystem Network */}
        <div className="mb-14 sm:mb-16 rounded-2xl bg-white border border-[#061e43]/10 p-6 sm:p-8 md:p-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full text-[10px] font-sans uppercase tracking-wider font-bold bg-[#061e43]/5 text-[#061e43] border border-[#061e43]/10">
                <Building2 size={12} />
                Recognized Publishing Network
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#061e43] tracking-tight">
                International Publisher & Indexing Ecosystem
              </h3>
              <p className="text-xs sm:text-sm text-[#061e43]/75 leading-relaxed font-medium">
                We provide manuscript preparation and publication guidance aligned with top-tier
                international publishers and major scholarly indexing authorities.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {publisherNetwork.map((pub, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-[#fafcfd] border border-[#061e43]/10 text-center hover:border-[#061e43]/30 hover:bg-white transition-all shadow-2xs flex flex-col justify-center items-center min-h-[76px]"
                  >
                    <span className="text-xs font-bold text-[#061e43] leading-tight mb-1">
                      {pub.name}
                    </span>
                    <span className="text-[9px] font-sans text-[#2e5994] font-semibold">
                      {pub.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Our Commitment & Direct Consultation CTA Banner */}
        <FadeIn direction="up">
          <div className="rounded-2xl bg-gradient-to-br from-[#061e43] via-[#0d2a58] to-[#061e43] text-white p-8 sm:p-12 shadow-xl relative overflow-hidden">
            {/* Ambient Background Decorative Grid */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-cyan-500/10 blur-[90px] rounded-full pointer-events-none" />

            <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight leading-snug">
                Empowering Research Through Knowledge, Technology, and Innovation.
              </h3>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-3xl mx-auto font-medium">
                We are committed to supporting meaningful academic research through structured
                guidance, research-focused solutions, and publication preparation services. By
                connecting research development with established academic publishing standards, we
                help researchers move forward with confidence.
              </p>

              <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => handleInquireResearch("Comprehensive Research Consultation")}
                  className="px-6 py-3.5 rounded-xl bg-white text-[#061e43] hover:bg-slate-100 font-bold text-sm tracking-tight transition-all duration-200 shadow-md flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95"
                >
                  <span>Inquire for Research Consultation</span>
                  <ArrowRight size={15} />
                </button>
                <a
                  href="#contact"
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm tracking-tight transition-all duration-200 flex items-center gap-2 cursor-pointer"
                >
                  <span>Connect with Academic Advisory</span>
                </a>
              </div>

              <div className="pt-2 text-xs font-sans text-white/60">
                Matt AI Solutions · Advancing Global Scholarship
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default ResearchAnalytics;

