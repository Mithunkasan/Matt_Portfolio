"use client";

import React from "react";
import { FadeIn } from "../animations/FadeIn";
import { AccordionRevealCard } from "../animations/CardAnimations";
import {
  Megaphone,
  MessageSquareHeart,
  Share2,
  Workflow,
  Handshake,
  GitMerge,
  TrendingUp,
  ArrowRight,
  Briefcase,
  CheckCircle2,
} from "lucide-react";

interface ResponsibilityItem {
  id: string;
  step: string;
  title: string;
  category: string;
  description: string;
  icon: React.ReactNode;
}

const responsibilities: ResponsibilityItem[] = [
  {
    id: "digital-marketing",
    step: "01",
    title: "Digital Marketing & Client Acquisition",
    category: "Growth & Outreach",
    description:
      "Find new clients through digital marketing campaigns and online business promotions.",
    icon: <Megaphone size={20} className="text-[#2e5994]" />,
  },
  {
    id: "word-of-mouth",
    step: "02",
    title: "Word of Mouth",
    category: "Organic Reputation",
    description:
      "Generate new business opportunities through word-of-mouth marketing and recommendations.",
    icon: <MessageSquareHeart size={20} className="text-[#061e43]" />,
  },
  {
    id: "referral-marketing",
    step: "03",
    title: "Referral Marketing",
    category: "Partner Network",
    description:
      "Acquire new clients through referrals from existing clients.",
    icon: <Share2 size={20} className="text-[#1d4370]" />,
  },
  {
    id: "meta-ads-management",
    step: "04",
    title: "Meta Ads Management",
    category: "Powered by Meta Flow",
    description:
      "Use our Meta Flow product to manage Meta Ads campaigns and generate potential business leads.",
    icon: <Workflow size={20} className="text-[#2e5994]" />,
  },
  {
    id: "client-relationship-management",
    step: "05",
    title: "Client Relationship Management",
    category: "Client Success",
    description:
      "Maintain good relationships and communication with existing clients.",
    icon: <Handshake size={20} className="text-[#0a2348]" />,
  },
  {
    id: "project-coordination",
    step: "06",
    title: "Project Coordination",
    category: "Client-Dev Alignment",
    description:
      "Act as a bridge between clients and developers, ensuring smooth communication and proper understanding of project requirements.",
    icon: <GitMerge size={20} className="text-[#244b80]" />,
  },
  {
    id: "business-development",
    step: "07",
    title: "Business Development",
    category: "Lead Conversion",
    description:
      "Identify new opportunities and convert potential leads into clients.",
    icon: <TrendingUp size={20} className="text-[#061e43]" />,
  },
];

export function BusinessAnalyst() {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      const briefInput = document.getElementById("brief") as HTMLTextAreaElement | null;
      if (briefInput) {
        briefInput.value =
          "I would like to connect with the Business Analyst team to discuss a new project or business partnership.";
        briefInput.focus();
      }
    }
  };

  return (
    <section
      id="business-analyst"
      className="py-16 sm:py-20 lg:py-24 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10 overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-blue-500/[0.04] blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 -right-32 w-96 h-96 bg-indigo-500/[0.04] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-3.5 max-w-3xl mx-auto mb-14 sm:mb-16">
          <FadeIn direction="up">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#061e43]/5 border border-[#061e43]/10 text-[11px] font-bold uppercase tracking-wider text-[#2e5994] mb-2">
              <Briefcase size={12} />
              Client Acquisition &amp; Project Alignment
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight">
              Business Analyst Team
            </h2>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <p className="text-sm sm:text-base text-[#061e43]/75 leading-relaxed font-medium">
              The Business Analyst team plays an important role in client acquisition, business
              development, and project communication—connecting client goals with engineering
              execution.
            </p>
          </FadeIn>
        </div>

        {/* Key Responsibilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {responsibilities.map((item, idx) => (
            <AccordionRevealCard key={item.id} index={idx} className="h-full">
              <div className="group bg-white rounded-2xl border border-[#061e43]/12 hover:border-[#061e43]/30 hover:shadow-xl transition-all duration-300 p-5 sm:p-6 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#061e43]/5 border border-[#061e43]/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                      {item.icon}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#2e5994]">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-sans font-extrabold px-2 py-0.5 rounded-md bg-[#061e43]/5 text-[#061e43]/70">
                        {item.step}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#061e43] group-hover:text-[#2e5994] transition-colors mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#061e43]/75 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#061e43]/8 flex items-center gap-1.5 text-[11px] font-semibold text-[#2e5994]">
                  <CheckCircle2 size={13} className="shrink-0" />
                  <span>Core Team Responsibility</span>
                </div>
              </div>
            </AccordionRevealCard>
          ))}

          {/* Dual-Mission Summary Card (fills remaining 2 columns on lg, full width on md) */}
          <AccordionRevealCard
            index={responsibilities.length}
            className="h-full md:col-span-2 lg:col-span-2"
          >
            <div className="bg-gradient-to-br from-[#061e43] via-[#0b2754] to-[#163b72] text-white rounded-2xl border border-[#061e43]/20 shadow-lg p-6 sm:p-8 flex flex-col justify-between h-full relative overflow-hidden">
              <div className="absolute -right-12 -bottom-12 w-56 h-56 bg-cyan-400/10 blur-3xl rounded-full pointer-events-none" />

              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold uppercase tracking-wider text-cyan-200 mb-3">
                  End-to-End Business &amp; Delivery Bridge
                </span>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight mb-3">
                  Driving Growth &amp; Seamless Project Execution
                </h3>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-medium max-w-2xl">
                  The Business Analyst team is responsible for both bringing in new business and
                  ensuring smooth communication between clients and the development team throughout
                  project execution.
                </p>
              </div>

              <div className="relative z-10 mt-6 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-white/10 text-[10px] font-semibold text-white/90">
                    Client Acquisition
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white/10 text-[10px] font-semibold text-white/90">
                    Meta Flow Lead Ops
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white/10 text-[10px] font-semibold text-white/90">
                    Requirement Alignment
                  </span>
                </div>

                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#061e43] hover:bg-cyan-50 text-xs font-bold transition-all shadow-sm cursor-pointer group/btn shrink-0 active:scale-[0.98]"
                >
                  <span>Connect with Our Team</span>
                  <ArrowRight
                    size={13}
                    className="group-hover/btn:translate-x-1 transition-transform"
                  />
                </button>
              </div>
            </div>
          </AccordionRevealCard>
        </div>
      </div>
    </section>
  );
}

export default BusinessAnalyst;
