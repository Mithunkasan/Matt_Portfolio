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
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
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
    <footer className="relative bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-8 overflow-hidden">
      {/* Background Animated Blob */}
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 relative overflow-hidden flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="Matt Engineering Solutions Logo"
                  fill
                  sizes="40px"
                  className="object-contain animate-[pulse_3s_infinite_alternate]"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm leading-tight text-white">MATT</span>
                <span className="text-[10px] tracking-wider text-cyan-400 font-semibold uppercase leading-none">
                  Engineering Solutions
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed max-w-sm text-slate-400">
              Matt Engineering Solutions develops premium custom software, enterprise platforms, and ecommerce websites. Helping businesses across India, Finland, Libya, UAE, and the UK scale digitally.
            </p>

            {/* Newsletter */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase font-bold tracking-wider text-slate-350">
                Subscribe to our Newsletter
              </h4>
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  required
                  className="flex-1 px-4 py-2 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors cursor-pointer"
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
                    className="text-xs text-emerald-400 flex items-center gap-1"
                  >
                    <Icon name="CheckCircle" className="w-3.5 h-3.5" />
                    Thank you! You are subscribed.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Services Col */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Services</h3>
            <ul className="space-y-2 text-sm">
              {servicesData.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <a href="#services" className="hover:text-cyan-400 transition-colors">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects Col */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Featured Projects</h3>
            <ul className="space-y-2 text-sm">
              {projectsData.map((project, idx) => (
                <li key={idx}>
                  <a href="#projects" className="hover:text-cyan-400 transition-colors">
                    {project.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Offices</h3>
            <ul className="space-y-2.5 text-xs">
              {officesData.slice(0, 3).map((office, idx) => (
                <li key={idx} className="space-y-0.5">
                  <span className="block font-semibold text-slate-300">{office.title}</span>
                  <span className="block text-slate-500 font-mono text-[10px]">{office.type}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Matt Engineering Solutions. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="https://www.facebook.com/mattenggsolutions" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors" aria-label="Facebook">
              <Icon name="Globe" className="w-4 h-4" />
            </a>
            <a href="https://www.instagram.com/mattengineering" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors" aria-label="Instagram">
              <Icon name="Palette" className="w-4 h-4" />
            </a>
            <a href="https://www.linkedin.com/company/mattengineeringsolutions" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors" aria-label="LinkedIn">
              <Icon name="Briefcase" className="w-4 h-4" />
            </a>
            <a href="https://x.com/mattenggsoln" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors" aria-label="Twitter">
              <Icon name="Cpu" className="w-4 h-4" />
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
            className="fixed bottom-6 right-6 p-3 rounded-full bg-blue-600 dark:bg-cyan-500 text-white z-40 shadow-lg shadow-blue-500/20 cursor-pointer focus:outline-none hover:bg-blue-700 dark:hover:bg-cyan-600 transition-colors"
            aria-label="Back to top"
          >
            <Icon name="ChevronUp" className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
