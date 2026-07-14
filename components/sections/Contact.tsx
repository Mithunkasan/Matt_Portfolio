"use client";

import React, { useState } from "react";
import { companyDetails } from "@/data/portfolioData";
import { FadeIn } from "../animations/FadeIn";
import { GlassCard } from "../cards/GlassCard";
import { Icon } from "../common/Icon";
import confetti from "canvas-confetti";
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

    // Simulate server submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      
      // Premium celebration effect!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      // Reset
      setName("");
      setEmail("");
      setBrief("");

      // Hide success note after 6s
      setTimeout(() => setSubmitted(false), 6000);
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-background border-b border-slate-200 dark:border-slate-800/60 transition-colors duration-300 relative z-10 overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="text-center space-y-4 mb-16">
          <FadeIn direction="up">
            <span className="text-xs uppercase tracking-widest font-black text-blue-650 dark:text-cyan-400">
              Get in Touch
            </span>
          </FadeIn>
          <FadeIn direction="up" delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Start Your Next Project
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="text-sm text-slate-655 dark:text-slate-400 max-w-lg mx-auto">
              Ready to automate operations, scale cloud systems, or build custom enterprise applications? Drop our engineers a message.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7 flex">
            <GlassCard
              glow
              glowColor="cyan"
              hoverEffect="none"
              className="p-8 w-full bg-slate-50/50 dark:bg-slate-900/20 border-slate-200/50 dark:border-slate-800/40 flex flex-col justify-between"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarne Koskinen"
                      className="w-full px-4 py-3 text-sm rounded-xl bg-white dark:bg-slate-950 border border-slate-250 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-550 focus:outline-none focus:border-blue-600 dark:focus:border-cyan-500 transition-colors shadow-sm"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. client@company.com"
                      className="w-full px-4 py-3 text-sm rounded-xl bg-white dark:bg-slate-950 border border-slate-250 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-550 focus:outline-none focus:border-blue-600 dark:focus:border-cyan-500 transition-colors shadow-sm"
                    />
                  </div>
                </div>

                {/* Country Dropdown */}
                <div className="space-y-2">
                  <label htmlFor="country" className="block text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500">
                    Project Target Location
                  </label>
                  <select
                    id="country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-4 py-3 text-sm rounded-xl bg-white dark:bg-slate-950 border border-slate-250 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 dark:focus:border-cyan-500 transition-colors shadow-sm"
                  >
                    {companyDetails.countriesServed.map((c) => (
                      <option key={c} value={c} className="dark:bg-slate-950">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message Brief */}
                <div className="space-y-2">
                  <label htmlFor="brief" className="block text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500">
                    Project Brief & Specifications
                  </label>
                  <textarea
                    id="brief"
                    rows={4}
                    required
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Briefly describe the software, website, or automation solutions required..."
                    className="w-full px-4 py-3 text-sm rounded-xl bg-white dark:bg-slate-950 border border-slate-255 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-550 focus:outline-none focus:border-blue-600 dark:focus:border-cyan-500 transition-colors shadow-sm resize-none"
                  />
                </div>

                {/* Submit Trigger */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl font-bold bg-blue-600 hover:bg-blue-700 dark:bg-cyan-505 dark:hover:bg-cyan-600 text-white shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Icon name="Settings" className="w-4 h-4 animate-spin" />
                      Sending Request...
                    </>
                  ) : (
                    <>
                      <Icon name="ArrowRight" className="w-4 h-4" />
                      Send Message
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
                    className="mt-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-2"
                  >
                    <Icon name="CheckCircle" className="w-4 h-4" />
                    Thank you! Our engineering team will review your specifications and follow up within 24 hours.
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassCard>
          </div>

          {/* Right Column: Connection Hub */}
          <div className="lg:col-span-5 flex">
            <GlassCard
              glow
              glowColor="blue"
              hoverEffect="none"
              className="p-8 w-full bg-slate-50/50 dark:bg-slate-900/20 border-slate-200/50 dark:border-slate-800/40 flex flex-col justify-between overflow-hidden relative"
            >
              <div className="space-y-8 relative z-10">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                    Contact Channels
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-455 mt-1 leading-relaxed">
                    Connect directly via our core email, phone numbers, or social handles.
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Email */}
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 dark:bg-cyan-500/10 text-blue-600 dark:text-cyan-400 border border-blue-500/20 dark:border-cyan-500/20 flex items-center justify-center shrink-0">
                      <Icon name="Mail" className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
                        Email Address
                      </span>
                      <a href={`mailto:${companyDetails.email}`} className="text-sm font-semibold text-slate-900 dark:text-slate-200 hover:text-blue-650 dark:hover:text-cyan-400 transition-colors">
                        {companyDetails.email}
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 dark:bg-cyan-500/10 text-blue-600 dark:text-cyan-400 border border-blue-500/20 dark:border-cyan-500/20 flex items-center justify-center shrink-0">
                      <Icon name="Phone" className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
                        Direct Phone
                      </span>
                      <a href={`tel:${companyDetails.phone.replace(/\s+/g, "")}`} className="text-sm font-semibold text-slate-900 dark:text-slate-200 hover:text-blue-650 dark:hover:text-cyan-400 transition-colors">
                        {companyDetails.phone}
                      </a>
                    </div>
                  </div>

                  {/* Offices count badge */}
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 dark:bg-cyan-500/10 text-blue-600 dark:text-cyan-400 border border-blue-500/20 dark:border-cyan-500/20 flex items-center justify-center shrink-0">
                      <Icon name="MapPin" className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
                        Global Coverage
                      </span>
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-200">
                        5 Strategic Offices & Campus Hubs
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Simulated Map Visual panel */}
              <div className="mt-8 relative h-36 w-full rounded-xl bg-slate-100 dark:bg-slate-950/65 border border-slate-200/50 dark:border-slate-850/50 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.1),transparent)]" />
                {/* SVG coordinate indicator overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:10px_10px]" />
                
                <div className="text-center z-10 space-y-1">
                  <span className="inline-flex items-center gap-1 text-[9px] bg-blue-600/10 text-blue-600 dark:text-cyan-400 border border-blue-500/20 px-2.5 py-0.5 rounded-full font-mono font-bold tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping" />
                    HQ LATENCY: 12MS
                  </span>
                  <p className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                    Kanyakumari, TN, India [8.0883° N, 77.5385° E]
                  </p>
                </div>
              </div>

            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
}
