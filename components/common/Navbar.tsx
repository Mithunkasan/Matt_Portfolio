"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ThemeToggle } from "./ThemeToggle";
import { Icon } from "./Icon";
import { Magnetic } from "../animations/Magnetic";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Technologies", id: "tech" },
  { label: "Projects", id: "projects" },
  { label: "Process", id: "process" },
  { label: "Contact", id: "contact" }
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const scrollY = window.scrollY;
      const threshold = windowHeight - 80;

      // Use a 40px hysteresis buffer to prevent layout-induced scroll pinning feedback loops
      setIsPinned((prev) => {
        if (prev) {
          return scrollY >= threshold - 40;
        } else {
          return scrollY >= threshold;
        }
      });

      const isScrolled = scrollY > windowHeight + 20;
      setScrolled((prev) => {
        if (prev !== isScrolled) return isScrolled;
        return prev;
      });

      // Simple active section detection based on page scroll (optimized for render checks)
      const scrollPosition = scrollY + 200;
      let currentSection = "home";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = item.id;
            break;
          }
        }
      }
      setActiveSection((prev) => {
        if (prev !== currentSection) return currentSection;
        return prev;
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Set initial state
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header 
        className={`left-0 right-0 z-40 transition-all duration-305 ${
          isPinned
            ? scrolled
              ? "fixed top-0 py-3 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 shadow-md"
              : "fixed top-0 py-5 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 shadow-sm"
            : "absolute top-0 py-5 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50"
        }`}
        style={{
          transform: isPinned ? "translateY(0)" : "translateY(-100%)"
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => scrollTo("home")}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div 
              id="navbar-logo-target" 
              className="w-10 h-10 relative group-hover:scale-105 transition-transform overflow-hidden flex items-center justify-center transition-opacity duration-300"
              style={{ opacity: isPinned ? 1 : 0 }}
            >
              <Image
                src="/logo.png"
                alt="Matt Engineering Solutions"
                fill
                sizes="40px"
                className="object-contain animate-[pulse_3s_infinite_alternate]"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm leading-tight text-slate-900 dark:text-white">
                MATT
              </span>
              <span className="text-[10px] tracking-wider text-slate-500 dark:text-cyan-400 font-semibold uppercase leading-none">
                Engineering Solutions
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/40 px-2 py-1.5 rounded-full backdrop-blur-sm">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors cursor-pointer focus:outline-none ${
                  activeSection === item.id
                    ? "text-white"
                    : "text-slate-650 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {activeSection === item.id && (
                  <motion.span
                    layoutId="activeNavTab"
                    className="absolute inset-0 bg-blue-600 dark:bg-cyan-500 rounded-full -z-10 shadow-[0_2px_10px_rgba(37,99,235,0.3)] dark:shadow-[0_2px_10px_rgba(6,182,212,0.3)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            <Magnetic>
              <button
                onClick={() => scrollTo("contact")}
                className="px-5 py-2 text-xs font-bold bg-slate-950 dark:bg-white text-white dark:text-slate-950 rounded-full border border-slate-900 dark:border-slate-200 hover:bg-slate-900 dark:hover:bg-slate-100 transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                Let&apos;s Talk
              </button>
            </Magnetic>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex md:hidden items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              <Icon name={isOpen ? "X" : "Menu"} className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[70px] z-30 bg-white dark:bg-slate-950 px-6 py-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:hidden justify-between"
          >
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`text-left text-lg font-bold py-2 border-b border-slate-100 dark:border-slate-900 transition-colors cursor-pointer ${
                    activeSection === item.id
                      ? "text-blue-600 dark:text-cyan-400"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="mt-8 flex flex-col gap-4">
              <button
                onClick={() => scrollTo("contact")}
                className="w-full py-3.5 text-center font-bold bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-500/20 cursor-pointer"
              >
                Let&apos;s Talk
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
