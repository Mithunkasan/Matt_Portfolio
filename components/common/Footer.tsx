"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { servicesData, projectsData, officesData } from "@/data/portfolioData";
import { Icon } from "./Icon";
import { motion, AnimatePresence } from "framer-motion";

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setShowScrollTop(window.scrollY > 400);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="relative bg-[#fafcfd] text-[#061e43]/75 border-t border-[#061e43]/10 pt-16 pb-10 overflow-hidden">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-[#061e43]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 relative rounded-xl bg-white border border-[#061e43]/15 p-1 shadow-2xs flex items-center justify-center">
                <Image
                  src="/Matt_logo.png"
                  alt="Matt Engineering Solutions Logo"
                  width={28}
                  height={28}
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-sm leading-tight text-[#061e43]">MATT</span>
                <span className="text-[10px] tracking-wider text-[#061e43]/70 font-semibold uppercase leading-none">
                  Engineering Solutions
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed max-w-sm text-[#061e43]/75 font-medium">
              Matt Engineering Solutions develops premium custom software, enterprise platforms, and scalable web architectures. Supporting partners across India, Finland, Libya, UAE, and the United Kingdom.
            </p>

            {/* Newsletter */}
            <div className="space-y-2.5 pt-2">
              <h4 className="text-[11px] uppercase font-sans font-bold tracking-wider text-[#061e43]">
                Engineering Insights & Updates
              </h4>
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter business email"
                  required
                  className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-white border border-[#061e43]/20 text-[#061e43] placeholder-[#061e43]/40 focus:outline-none focus:border-[#061e43] transition-colors shadow-2xs"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-[#061e43] hover:bg-[#061e43]/90 text-white rounded-xl transition-all shadow-xs cursor-pointer hover:scale-105 active:scale-95"
                >
                  Join
                </button>
              </form>
              <AnimatePresence>
                {subscribed && (
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs text-emerald-700 font-medium flex items-center gap-1.5"
                  >
                    <Icon name="CheckCircle" className="w-3.5 h-3.5 text-emerald-600" />
                    Thank you! You are subscribed to our technical updates.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Services Col */}
          <div>
            <h3 className="text-xs font-sans font-bold text-[#061e43] mb-4 uppercase tracking-wider">Capabilities</h3>
            <ul className="space-y-2.5 text-xs font-medium">
              {servicesData.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a href="#services" className="text-[#061e43]/75 hover:text-[#061e43] transition-colors">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects Col */}
          <div>
            <h3 className="text-xs font-sans font-bold text-[#061e43] mb-4 uppercase tracking-wider">Case Studies</h3>
            <ul className="space-y-2.5 text-xs font-medium">
              {projectsData.map((project, idx) => (
                <li key={idx}>
                  <a href="#projects" className="text-[#061e43]/75 hover:text-[#061e43] transition-colors">
                    {project.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-xs font-sans font-bold text-[#061e43] mb-4 uppercase tracking-wider">Global Hubs</h3>
            <ul className="space-y-3 text-xs">
              {officesData.slice(0, 3).map((office, idx) => (
                <li key={idx} className="space-y-0.5">
                  <span className="block font-bold text-[#061e43]">{office.title}</span>
                  <span className="block text-[#061e43]/60 font-sans text-[10px]">{office.type}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-6 border-t border-[#061e43]/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-sans text-[#061e43]/60">
          <p>© {new Date().getFullYear()} Matt Engineering Solutions. All rights reserved.</p>
          <div className="flex gap-4 text-[#061e43]/70">
            <a href="https://www.linkedin.com/company/mattengineeringsolutions" target="_blank" rel="noopener noreferrer" className="hover:text-[#061e43] transition-colors" aria-label="LinkedIn">
              <Icon name="Briefcase" className="w-4 h-4" />
            </a>
            <a href="https://x.com/mattenggsoln" target="_blank" rel="noopener noreferrer" className="hover:text-[#061e43] transition-colors" aria-label="Twitter">
              <Icon name="Cpu" className="w-4 h-4" />
            </a>
            <a href="https://www.facebook.com/mattenggsolutions" target="_blank" rel="noopener noreferrer" className="hover:text-[#061e43] transition-colors" aria-label="Facebook">
              <Icon name="Globe" className="w-4 h-4" />
            </a>
            <a href="https://www.instagram.com/mattengineering" target="_blank" rel="noopener noreferrer" className="hover:text-[#061e43] transition-colors" aria-label="Instagram">
              <Icon name="Palette" className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 p-3 rounded-full bg-[#061e43] text-white z-40 shadow-lg shadow-[#061e43]/20 cursor-pointer focus:outline-none hover:bg-[#061e43]/90 transition-all hover:scale-110 active:scale-95"
            aria-label="Back to top"
          >
            <Icon name="ChevronUp" className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}

