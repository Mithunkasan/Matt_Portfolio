"use client";

import React, { useState } from "react";
import { companyDetails } from "@/data/portfolioData";
import { FadeIn } from "../animations/FadeIn";
import { GlassCard } from "../cards/GlassCard";
import { Icon } from "../common/Icon";
import { motion, AnimatePresence } from "framer-motion";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("India");
  const [brief, setBrief] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    setTimeout(async () => {
      setIsSubmitting(false);
      setSubmitted(true);

      // Lightweight dynamic confetti on success only
      try {
        const confetti = (await import("canvas-confetti")).default;
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.7 }
        });
      } catch (err) {
        // fallback gracefully
      }

      setName("");
      setEmail("");
      setBrief("");

      setTimeout(() => setSubmitted(false), 6000);
    }, 1200);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10 overflow-hidden"
    >
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-[#061e43]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header Block */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-12">
          <FadeIn direction="up">
            <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight">
              Start Your Next System Architecture
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="text-xs sm:text-sm text-[#061e43]/75 leading-relaxed font-normal max-w-2xl mx-auto">
              Ready to automate operations, scale cloud systems, or build custom enterprise applications? Drop our senior architects a message.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-6xl mx-auto items-stretch">
          {/* Left Column: Form */}
          <div className="lg:col-span-7 flex">
            <GlassCard
              glow
              glowColor="default"
              hoverEffect="none"
              className="p-5 sm:p-8 w-full bg-white/90 border-[#061e43]/15 shadow-sm flex flex-col justify-between"
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-[#061e43]/80 font-sans">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarne Koskinen"
                      className="w-full px-4 py-3 text-sm rounded-xl bg-slate-50 border border-[#061e43]/20 text-[#061e43] placeholder-[#061e43]/40 focus:outline-none focus:border-[#061e43] transition-colors shadow-2xs"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#061e43]/80 font-sans">
                      Business Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. client@enterprise.com"
                      className="w-full px-4 py-3 text-sm rounded-xl bg-slate-50 border border-[#061e43]/20 text-[#061e43] placeholder-[#061e43]/40 focus:outline-none focus:border-[#061e43] transition-colors shadow-2xs"
                    />
                  </div>
                </div>

                {/* Country Dropdown */}
                <div className="space-y-1.5">
                  <label htmlFor="country" className="block text-xs font-bold uppercase tracking-wider text-[#061e43]/80 font-sans">
                    Project Target Region
                  </label>
                  <select
                    id="country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-4 py-3 text-sm rounded-xl bg-slate-50 border border-[#061e43]/20 text-[#061e43] focus:outline-none focus:border-[#061e43] transition-colors shadow-2xs cursor-pointer"
                  >
                    {companyDetails.countriesServed.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message Brief */}
                <div className="space-y-1.5">
                  <label htmlFor="brief" className="block text-xs font-bold uppercase tracking-wider text-[#061e43]/80 font-sans">
                    Project Architecture & Specifications *
                  </label>
                  <textarea
                    id="brief"
                    rows={4}
                    required
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Describe your system requirements, technical stack preferences, or scalability goals..."
                    className="w-full px-4 py-3 text-sm rounded-xl bg-slate-50 border border-[#061e43]/20 text-[#061e43] placeholder-[#061e43]/40 focus:outline-none focus:border-[#061e43] transition-colors shadow-2xs resize-none"
                  />
                </div>

                {/* Submit Trigger */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl font-bold bg-[#061e43] hover:bg-[#061e43]/90 text-white shadow-md shadow-[#061e43]/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99]"
                >
                  {isSubmitting ? (
                    <>
                      <Icon name="Settings" className="w-4 h-4 animate-spin" />
                      Dispatching to Engineering Team...
                    </>
                  ) : (
                    <>
                      <Icon name="ArrowRight" className="w-4 h-4" />
                      Submit Project Specifications
                    </>
                  )}
                </button>
              </form>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2.5 font-medium"
                  >
                    <Icon name="CheckCircle" className="w-4 h-4 text-emerald-600 shrink-0" />
                    Thank you! Our principal engineering team will review your specs and respond within 24 business hours.
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassCard>
          </div>

          {/* Right Column: Direct Channels & Live Telemetry */}
          <div className="lg:col-span-5 flex">
            <GlassCard
              glow
              glowColor="default"
              hoverEffect="none"
              className="p-5 sm:p-8 w-full bg-white/90 border-[#061e43]/15 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-[#061e43]">
                    Direct Engineering Channels
                  </h3>
                  <p className="text-xs text-[#061e43]/70 mt-1 leading-relaxed font-medium">
                    Speak directly with lead developers, systems architects, or regional hub coordinators.
                  </p>
                </div>

                <div className="space-y-5">
                  {/* Email */}
                  <div className="flex gap-3.5 items-start">
                    <div className="w-10 h-10 rounded-xl bg-[#061e43]/5 text-[#061e43] border border-[#061e43]/10 flex items-center justify-center shrink-0">
                      <Icon name="Mail" className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-sans font-bold text-[#061e43]/60 uppercase tracking-widest leading-none mb-1">
                        Corporate Inquiry
                      </span>
                      <a href={`mailto:${companyDetails.email}`} className="text-sm font-bold text-[#061e43] hover:text-blue-600 transition-colors">
                        {companyDetails.email}
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-3.5 items-start">
                    <div className="w-10 h-10 rounded-xl bg-[#061e43]/5 text-[#061e43] border border-[#061e43]/10 flex items-center justify-center shrink-0">
                      <Icon name="Phone" className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-sans font-bold text-[#061e43]/60 uppercase tracking-widest leading-none mb-1">
                        Direct Line
                      </span>
                      <a href={`tel:${companyDetails.phone.replace(/\s+/g, "")}`} className="text-sm font-bold text-[#061e43] hover:text-blue-600 transition-colors">
                        {companyDetails.phone}
                      </a>
                    </div>
                  </div>

                  {/* Physical Hubs */}
                  <div className="flex gap-3.5 items-start">
                    <div className="w-10 h-10 rounded-xl bg-[#061e43]/5 text-[#061e43] border border-[#061e43]/10 flex items-center justify-center shrink-0">
                      <Icon name="MapPin" className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-sans font-bold text-[#061e43]/60 uppercase tracking-widest leading-none mb-1">
                        Operating Offices
                      </span>
                      <span className="text-sm font-bold text-[#061e43]">
                        5 Physical Operating Locations
                      </span>
                    </div>
                  </div>
                </div>
              </div>

            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}

