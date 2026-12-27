"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { ThemeToggle } from "./ThemeToggle";
import { Icon } from "./Icon";
import { Magnetic } from "../animations/Magnetic";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Software", id: "software-development" },
  { label: "Research", id: "research-analytics" },
  { label: "Data Science", id: "data-science" },
  { label: "AI / ML", id: "ai-ml-team" },
  { label: "AI Products", id: "ai-products" },
  { label: "Hardware & IoT", id: "hardware-engineering" },
  { label: "Business Analyst", id: "business-analyst" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" }
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const headerRef = useRef<HTMLElement>(null);

  const updateActiveSection = useCallback(() => {
    setIsScrolled(window.scrollY > 40);

    const scrollBottom = window.innerHeight + window.scrollY;
    const docHeight = document.documentElement.scrollHeight;
    if (scrollBottom >= docHeight - 40) {
      const lastId = navItems[navItems.length - 1].id;
      setActiveSection((prev) => (prev === lastId ? prev : lastId));
      return;
    }

    const headerHeight = headerRef.current?.offsetHeight ?? 80;
    const triggerY = headerHeight + 120;

    let current = navItems[0].id;
    for (const item of navItems) {
      const el = document.getElementById(item.id);
      if (el && el.getBoundingClientRect().top <= triggerY) {
        current = item.id;
      }
    }

    setActiveSection((prev) => (prev === current ? prev : current));
  }, []);

  useEffect(() => {
    let frameId: number | null = null;

    const handleScrollOrResize = () => {
      if (frameId === null) {
        frameId = requestAnimationFrame(() => {
          updateActiveSection();
          frameId = null;
        });
      }
    };

    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });
    handleScrollOrResize();

    return () => {
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
    };
  }, [updateActiveSection]);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      const headerHeight = headerRef.current?.offsetHeight ?? 72;
      const targetTop = el.getBoundingClientRect().top + window.scrollY - headerHeight + 2;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 left-0 right-0 z-50 transition-[padding,background-color,border-color,box-shadow] duration-300 ${
          isScrolled
            ? "py-3 bg-white/85 backdrop-blur-md border-b border-[#061e43]/10 shadow-xs"
            : "py-5 bg-transparent border-b border-transparent"
        }`}
      >
        <div className="w-full max-w-[96%] xl:max-w-[1536px] 2xl:max-w-[1680px] mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-4">
          {/* Logo Brand Mark */}
          <button
            onClick={() => scrollTo("home")}
            className="flex items-center gap-2.5 xl:gap-3 cursor-pointer group text-left focus:outline-none shrink-0"
            aria-label="Matt Engineering Solutions Home"
          >
            <div className="w-10 h-10 xl:w-11 xl:h-11 relative rounded-xl bg-white/90 border border-[#061e43]/15 p-1.5 shadow-xs group-hover:scale-105 transition-transform flex items-center justify-center shrink-0">
              <Image
                src="/Matt_logo.png"
                alt="Matt Engineering Solutions"
                width={32}
                height={32}
                priority
                className="object-contain"
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-extrabold text-base xl:text-lg tracking-tight leading-none text-[#061e43]">
                MATT
              </span>
              <span className="text-[10px] xl:text-[11px] tracking-wider text-[#061e43]/70 font-semibold uppercase leading-none mt-1">
                Engineering Solutions
              </span>
            </div>
          </button>

          {/* Desktop Navigation Pill */}
          <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1 bg-white/85 border border-[#061e43]/10 px-1.5 py-1 xl:px-2 xl:py-1.5 rounded-full backdrop-blur-md shadow-xs">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`relative inline-flex items-center justify-center whitespace-nowrap px-2 xl:px-2.5 2xl:px-3 py-1.5 xl:py-2 rounded-full text-[11px] xl:text-xs 2xl:text-[13px] font-semibold tracking-normal leading-none transition-colors cursor-pointer focus:outline-none shrink-0 ${
                    isActive
                      ? "text-white"
                      : "text-[#061e43]/75 hover:text-[#061e43] hover:bg-slate-100/60"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavTab"
                      className="absolute inset-0 bg-[#061e43] rounded-full -z-10 shadow-xs"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Area */}
          <div className="hidden xl:flex items-center gap-2.5 xl:gap-3 shrink-0">
            <ThemeToggle />
            <Magnetic>
              <button
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center justify-center whitespace-nowrap px-5 xl:px-6 py-2 xl:py-2.5 text-xs xl:text-sm font-bold bg-[#061e43] text-white rounded-full border border-[#061e43] hover:bg-[#061e43]/90 transition-all shadow-xs hover:shadow-md cursor-pointer hover:scale-105 active:scale-95 leading-none shrink-0"
              >
                Let&apos;s Build
              </button>
            </Magnetic>
          </div>

          {/* Mobile & Tablet Menu Trigger */}
          <div className="flex xl:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl bg-white border border-[#061e43]/15 text-[#061e43] cursor-pointer shadow-xs active:scale-95 transition-transform"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              <Icon name={isOpen ? "X" : "Menu"} className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[64px] sm:top-[72px] z-40 bg-white/95 backdrop-blur-xl px-4 sm:px-6 py-5 sm:py-6 border-b border-[#061e43]/15 shadow-xl flex flex-col xl:hidden text-[#061e43] max-h-[calc(100vh-68px)] overflow-y-auto overscroll-contain"
          >
            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`text-left text-base font-bold py-2.5 px-3 rounded-lg transition-colors cursor-pointer ${
                    activeSection === item.id
                      ? "bg-[#061e43] text-white"
                      : "text-[#061e43]/75 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="mt-6 pt-4 border-t border-[#061e43]/10">
              <button
                onClick={() => scrollTo("contact")}
                className="w-full py-3 text-center font-bold bg-[#061e43] text-white rounded-xl shadow-md cursor-pointer"
              >
                Start a Project
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
