"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FadeIn } from "../animations/FadeIn";
import {
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Maximize2,
  Sparkles,
  TrendingUp,
  PhoneCall,
  X,
  ArrowRight,
  Clock,
} from "lucide-react";

export interface AIProductItem {
  id: string;
  title: string;
  badge: string;
  status: string;
  statusVariant: "live" | "development" | "active";
  image?: string;
  websiteUrl?: string;
  description: string;
  features: string[];
  tags: string[];
}

export const aiProductsData: AIProductItem[] = [
  {
    id: "digital-marketing-manager",
    title: "Digital Marketing Manager (DMM)",
    badge: "SEO · AEO · GEO",
    status: "Live",
    statusVariant: "live",
    image: "/ai2.png",
    websiteUrl: "https://matt-digital-marketing.vercel.app/",
    description:
      "Helps companies manage and improve their digital marketing activities by analyzing business profiles, benchmarking competitors, and generating daily tasks with monthly KPI evaluation.",
    features: [
      "Analyzes company details and business positioning",
      "Evaluates competitors' profiles and digital marketing strategies",
      "Generates daily digital marketing tasks tailored to goals",
      "Integrated KPI tracking system for daily task progress",
      "End-of-month performance evaluation and next-month plan",
      "Improves online visibility and rankings across SEO, AEO, and GEO",
    ],
    tags: ["SEO", "AEO", "GEO", "KPI Tracking"],
  },
  {
    id: "meta-flow",
    title: "Meta Flow",
    badge: "Meta Ads & Leads",
    status: "Live",
    statusVariant: "live",
    image: "/ai1.png",
    websiteUrl: "https://matt-digital-marketing.vercel.app/",
    description:
      "A centralized platform for managing Meta Ads and all incoming leads in one place, combining 24/7 automated replies, keyword-based bulk messaging, and lead categorization.",
    features: [
      "Manage Meta Ads and all incoming leads in one place",
      "Automatically respond to incoming leads 24/7",
      "Send bulk automated replies based on predefined keywords",
      "Automatically categorize and filter leads into Hot, Normal, and more",
      "Supports manual messaging and lead management",
    ],
    tags: ["Meta Ads", "24/7 Auto-Reply", "Lead Filtering"],
  },
  {
    id: "matt-voice-agent",
    title: "Matt Voice Agent",
    badge: "Voice Automation",
    status: "Active",
    statusVariant: "active",
    image: "/ai3.png",
    description:
      "An AI-powered voice automation solution designed to handle high volumes of incoming calls, helping businesses avoid missed leads and improve customer communication.",
    features: [
      "Handles large volumes of incoming calls, including 100+ calls",
      "Provides automated responses to callers",
      "Helps businesses avoid missing potential leads from unanswered calls",
      "Improves customer communication and lead conversion",
    ],
    tags: ["Voice AI", "100+ Calls", "Lead Conversion"],
  },
  {
    id: "scopus-generator",
    title: "Scopus Generator",
    badge: "Academic Research",
    status: "Live",
    statusVariant: "live",
    image: "/ai4.png",
    websiteUrl: "https://www.mattrd.com/scopus-generator",
    description:
      "An AI-powered tool designed to help researchers and academic paper writers with Scopus-related research and structured paper preparation.",
    features: [
      "Assists researchers with Scopus-related research workflows",
      "Supports academic paper writers in structured paper preparation",
      "Streamlines scholarly formatting and research alignment",
    ],
    tags: ["Scopus", "Academic Writing", "Research AI"],
  },
  {
    id: "matt-ai-stock-predictor",
    title: "Matt AI Stock Market Predictor",
    badge: "Market Analytics",
    status: "In Development",
    statusVariant: "development",
    description:
      "Currently under development. Analyzes stock market trends and stock values, predicts weekly and monthly movements, and helps users compare investment opportunities.",
    features: [
      "Analyzes stock market trends and stock values",
      "Predicts potential stock movements on a weekly and monthly basis",
      "Helps users compare stocks and identify better opportunities",
      "Provides insights on which stocks may be worth considering",
    ],
    tags: ["Stock Analysis", "Weekly Forecast", "Monthly Forecast"],
  },
];

const statusStyles: Record<AIProductItem["statusVariant"], string> = {
  live: "bg-emerald-50 text-emerald-700 border-emerald-200",
  active: "bg-blue-50 text-[#2e5994] border-blue-200",
  development: "bg-amber-50 text-amber-700 border-amber-200",
};

export function AIProducts() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; title: string } | null>(null);
  const [expandedProducts, setExpandedProducts] = useState<Record<string, boolean>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  const toggleFeatures = (id: string) => {
    setExpandedProducts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleInquireProduct = (productTitle: string) => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      const briefInput = document.getElementById("brief") as HTMLTextAreaElement | null;
      if (briefInput) {
        briefInput.value = `I would like to learn more about Matt Engineering Solutions' AI Product: "${productTitle}".`;
        briefInput.focus();
      }
    }
  };

  return (
    <section
      id="ai-products"
      className="py-16 sm:py-20 lg:py-24 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-12 sm:mb-14">
          <FadeIn direction="up">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2e5994] mb-1.5">
              <Sparkles size={12} />
              <span>Matt Engineering Solutions · AI Solutions</span>
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight">
              AI Products Team
            </h2>
          </FadeIn>

          <FadeIn direction="up" delay={0.12}>
            <p className="text-sm sm:text-base text-[#061e43]/75 leading-relaxed font-normal">
              Dedicated AI-powered products built under Matt Engineering Solutions for digital
              marketing, Meta Ads lead automation, voice automation, academic research, and market
              forecasting.
            </p>
          </FadeIn>
        </div>

        {/* Clean Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiProductsData.map((product, idx) => {
            const isExpanded = !!expandedProducts[product.id];
            const hasValidImage = Boolean(product.image) && !failedImages[product.id];
            const visibleFeatures = isExpanded ? product.features : product.features.slice(0, 3);

            return (
              <motion.article
                key={product.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : (idx % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group bg-white rounded-2xl border border-[#061e43]/12 hover:border-[#061e43]/25 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Clean Product Preview */}
                <div className="relative w-full aspect-[16/10] bg-slate-100 border-b border-[#061e43]/10 overflow-hidden">
                  {hasValidImage && product.image ? (
                    <>
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                        }
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedImage({ src: product.image!, title: product.title })
                        }
                        className="absolute bottom-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#061e43] border border-[#061e43]/10 shadow-xs flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                        aria-label={`View enlarged visual of ${product.title}`}
                        title="Enlarge Image"
                      >
                        <Maximize2 size={13} />
                      </button>
                    </>
                  ) : (
                    <div className="w-full h-full bg-slate-100 flex flex-col items-center justify-center p-6 text-center text-[#061e43]/70">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#061e43]/10 flex items-center justify-center mb-2 text-[#2e5994] shadow-2xs">
                        {product.id === "matt-voice-agent" ? (
                          <PhoneCall size={18} />
                        ) : (
                          <TrendingUp size={18} />
                        )}
                      </div>
                      <span className="text-xs font-semibold text-[#061e43]">
                        {product.title}
                      </span>
                      <span className="text-[11px] text-[#061e43]/55 mt-0.5 flex items-center gap-1">
                        <Clock size={11} />
                        Preview Coming Soon
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-5 flex flex-col justify-between flex-grow gap-4">
                  <div className="space-y-3">
                    {/* AI-Powered Indicator & Status Row */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#2e5994]/10 text-[#2e5994] text-[10.5px] font-semibold">
                          <Sparkles size={10} />
                          AI-Powered
                        </span>
                        <span className="text-[11px] font-medium text-[#061e43]/55">
                          {product.badge}
                        </span>
                      </div>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0 ${statusStyles[product.statusVariant]}`}
                      >
                        {product.status}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="text-base sm:text-[17px] font-bold text-[#061e43] group-hover:text-[#2e5994] transition-colors leading-snug mb-1.5">
                        {product.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#061e43]/75 leading-relaxed font-normal">
                        {product.description}
                      </p>
                    </div>

                    {/* Key Capabilities */}
                    <div className="pt-2 border-t border-[#061e43]/8">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#061e43]/55">
                          Key Capabilities
                        </span>
                        {product.features.length > 3 && (
                          <button
                            type="button"
                            onClick={() => toggleFeatures(product.id)}
                            className="text-[11px] font-semibold text-[#2e5994] hover:text-[#061e43] cursor-pointer flex items-center gap-0.5 transition-colors"
                            aria-expanded={isExpanded}
                          >
                            <span>
                              {isExpanded ? "Show less" : `+${product.features.length - 3} more`}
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

                      <ul className="space-y-1.5 text-xs text-[#061e43]/80">
                        <AnimatePresence initial={false}>
                          {visibleFeatures.map((feature) => (
                            <motion.li
                              key={feature}
                              initial={shouldReduceMotion ? false : { opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                              transition={{ duration: 0.18 }}
                              className="flex items-start gap-2"
                            >
                              <CheckCircle2
                                size={13}
                                className="text-[#2e5994] mt-0.5 shrink-0"
                              />
                              <span className="text-[12px] leading-snug">{feature}</span>
                            </motion.li>
                          ))}
                        </AnimatePresence>
                      </ul>
                    </div>
                  </div>

                  {/* Footer: Tags & CTA */}
                  <div className="pt-3 border-t border-[#061e43]/8 space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {product.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-[#061e43]/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {product.websiteUrl ? (
                      <a
                        href={product.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 bg-[#061e43] hover:bg-[#0d2a58] text-white"
                      >
                        <span>Visit Product Website</span>
                        <ExternalLink size={13} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleInquireProduct(product.title)}
                        className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer bg-white hover:bg-[#061e43] text-[#061e43] hover:text-white border border-[#061e43]/15"
                      >
                        <span>Website Coming Soon · Inquire</span>
                        <ArrowRight size={13} />
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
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
                  AI Products Team · Preview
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
          </div>
        </div>
      )}
    </section>
  );
}

export default AIProducts;
