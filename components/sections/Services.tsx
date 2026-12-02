"use client";

import React, { useState, useMemo } from "react";
import { servicesData } from "@/data/portfolioData";
import { Service } from "@/types/portfolio";
import { GlassCard } from "../cards/GlassCard";
import { Icon } from "../common/Icon";
import { FadeIn } from "../animations/FadeIn";
import { RummyShuffleCard } from "../animations/CardAnimations";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  { id: "all", label: "All Capabilities" },
  { id: "enterprise", label: "Enterprise & Cloud" },
  { id: "web", label: "Web & Platforms" },
  { id: "automation", label: "Automation & AI" },
  { id: "design", label: "Design & Systems" },
];

const categoryMap: Record<string, string[]> = {
  enterprise: ["enterprise", "cloud-apps", "erp", "db-design"],
  web: ["web-dev", "web-apps", "ecommerce", "admin-dashboards"],
  automation: ["automation", "ai", "api-dev", "iot"],
  design: ["ui-ux", "crm", "maintenance"],
};

// Technical tags per service for authentic senior engineering fidelity
const serviceTags: Record<string, string[]> = {
  "web-dev": ["Next.js", "SEO Optimized", "Responsive", "Core Web Vitals"],
  "web-apps": ["React 19", "TypeScript", "State Machine", "Real-time"],
  "enterprise": ["Distributed Systems", "RBAC", "Audit Logs", "SLA 99.9%"],
  "ecommerce": ["Stripe/Razorpay", "Inventory Sync", "Cart Optimization"],
  "automation": ["Workflow Engines", "Webhook Pipelines", "Task Queues"],
  "cloud-apps": ["AWS ECS/Lambda", "Docker", "Zero-downtime CI/CD"],
  "ui-ux": ["Figma Systems", "Design Tokens", "Accessibility WCAG"],
  "maintenance": ["24/7 Monitoring", "Security Patches", "DB Backups"],
  "api-dev": ["RESTful", "GraphQL", "Swagger Docs", "Rate Limiting"],
  "db-design": ["PostgreSQL", "Redis", "Schema Migrations", "Query Tuning"],
  "admin-dashboards": ["Analytics Visuals", "Export/Import", "Data Filters"],
  "crm": ["Sales Pipeline", "Contact Management", "Email Automations"],
  "erp": ["Resource Planning", "Multi-tenancy", "Financial Tracking"],
  "ai": ["LLM Workflows", "Vector Embeddings", "Intelligent Agents"],
  "iot": ["MQTT", "Sensor Telemetry", "Hardware Integration"],
};

export function Services() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredServices = useMemo(() => {
    return servicesData.filter((service) => {
      const matchesSearch =
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;
      if (activeCategory === "all") return true;

      const allowedIds = categoryMap[activeCategory] || [];
      return allowedIds.includes(service.id);
    });
  }, [activeCategory, searchQuery]);

  const handleInquire = (serviceTitle: string) => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      const briefInput = document.getElementById("brief") as HTMLTextAreaElement | null;
      if (briefInput) {
        briefInput.value = `I am interested in consulting regarding ${serviceTitle}.`;
        briefInput.focus();
      }
    }
  };

  return (
    <section
      id="services"
      className="py-24 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10 overflow-hidden"
    >
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-blue-500/[0.03] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header Block */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-12">
          <FadeIn direction="up">
            <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight">
              Engineered for Global Scale & Reliability
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="text-xs sm:text-sm text-[#061e43]/75 leading-relaxed max-w-2xl mx-auto font-normal">
              We design, build, deploy, and scale world-class software architectures tailored for enterprise automation, high-traffic digital platforms, and mission-critical operations.
            </p>
          </FadeIn>
        </div>

        {/* Filter Controls & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-[#061e43]/10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer focus:outline-none ${
                    isActive
                      ? "text-white"
                      : "text-[#061e43]/70 hover:text-[#061e43] bg-white border border-[#061e43]/10 hover:border-[#061e43]/25"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeServiceTab"
                      className="absolute inset-0 bg-[#061e43] rounded-full -z-10 shadow-xs"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    />
                  )}
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Search capability or stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3.5 py-2 pl-9 text-xs rounded-full bg-white border border-[#061e43]/15 text-[#061e43] placeholder-[#061e43]/40 focus:outline-none focus:border-[#061e43] shadow-2xs transition-colors"
            />
            <Icon name="Globe" className="w-3.5 h-3.5 text-[#061e43]/40 absolute left-3 top-2.5" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-2.5 text-[10px] text-[#061e43]/50 hover:text-[#061e43] font-bold"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-[#061e43]/60 mb-6 font-sans font-medium">
          <span>Showing {filteredServices.length} production capabilities</span>
          {activeCategory !== "all" && (
            <span className="uppercase text-[10px] tracking-wider bg-[#061e43]/5 px-2 py-0.5 rounded">
              Filter: {categories.find((c) => c.id === activeCategory)?.label}
            </span>
          )}
        </div>

        {/* Dynamic Responsive Capabilities Grid — Rummy Card-Shuffle Entrance */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => {
              const tags = serviceTags[service.id] || ["Enterprise Architecture", "Scalable Systems"];

              return (
                <RummyShuffleCard key={service.id} index={idx} className="h-full">
                  <GlassCard
                    glow
                    glowColor="default"
                    hoverEffect="lift"
                    className="p-5 sm:p-6 h-full flex flex-col justify-between group cursor-pointer border-[#061e43]/15 bg-white/85"
                    onClick={() => handleInquire(service.title)}
                  >
                    <div>
                      {/* Top Header Row with Icon */}
                      <div className="w-12 h-12 rounded-xl bg-[#061e43]/5 border border-[#061e43]/10 flex items-center justify-center text-[#061e43] group-hover:bg-[#061e43] group-hover:text-white transition-colors duration-300 mb-4">
                        <Icon name={service.icon} className="w-6 h-6" />
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-bold text-[#061e43] group-hover:text-[#2e5994] transition-colors duration-200">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="mt-2 text-xs sm:text-sm text-[#061e43]/75 leading-relaxed font-medium">
                        {service.description}
                      </p>

                      {/* Architecture & Tech Tags */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-sans px-2 py-0.5 rounded bg-[#061e43]/5 text-[#061e43]/80 border border-[#061e43]/10 font-semibold"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Footer */}
                    <div className="mt-6 pt-4 border-t border-[#061e43]/10 flex items-center justify-between text-xs font-bold text-[#061e43]">
                      <span className="group-hover:text-[#2e5994] transition-colors">
                        Consult on Architecture
                      </span>
                      <div className="w-7 h-7 rounded-full bg-[#061e43]/5 group-hover:bg-[#061e43] group-hover:text-white flex items-center justify-center transition-colors">
                        <Icon name="ArrowRight" className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  </GlassCard>
                </RummyShuffleCard>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredServices.length === 0 && (
          <div className="text-center py-16 bg-white/50 rounded-2xl border border-dashed border-[#061e43]/20">
            <Icon name="Globe" className="w-8 h-8 text-[#061e43]/30 mx-auto mb-3" />
            <p className="text-sm font-bold text-[#061e43]">No capabilities matched &ldquo;{searchQuery}&rdquo;</p>
            <p className="text-xs text-[#061e43]/60 mt-1">Try searching for keywords like &quot;React&quot;, &quot;Cloud&quot;, or &quot;API&quot;.</p>
            <button
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="mt-4 px-4 py-1.5 rounded-full bg-[#061e43] text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

