"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { OfficeLocation, officeLocationsList } from "../common/InteractiveMap";
import { Icon } from "../common/Icon";

interface OfficeLocationShowcaseProps {
  activeLocation: OfficeLocation;
  onSelectLocation: (location: OfficeLocation) => void;
}

export function OfficeLocationShowcase({
  activeLocation,
  onSelectLocation,
}: OfficeLocationShowcaseProps) {
  const [copied, setCopied] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);

  const currentIndex = officeLocationsList.findIndex(
    (loc) => loc.id === activeLocation.id
  );

  // Ensure active location is valid
  useEffect(() => {
    if (currentIndex === -1 && officeLocationsList.length > 0) {
      onSelectLocation(officeLocationsList[0]);
    }
  }, [currentIndex, onSelectLocation]);

  // Auto-tour timer (cycles smoothly every 6 seconds when active)
  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setInterval(() => {
      setDirection(1);
      const nextIdx = (currentIndex + 1) % officeLocationsList.length;
      onSelectLocation(officeLocationsList[nextIdx]);
    }, 6000);

    return () => clearInterval(timer);
  }, [isAutoPlaying, currentIndex, onSelectLocation]);

  // Navigate to previous location
  const handlePrev = () => {
    setDirection(-1);
    const prevIdx =
      (currentIndex - 1 + officeLocationsList.length) %
      officeLocationsList.length;
    onSelectLocation(officeLocationsList[prevIdx]);
  };

  // Navigate to next location
  const handleNext = () => {
    setDirection(1);
    const nextIdx = (currentIndex + 1) % officeLocationsList.length;
    onSelectLocation(officeLocationsList[nextIdx]);
  };

  // Handle direct tab select
  const handleTabSelect = (loc: OfficeLocation, targetIdx: number) => {
    setDirection(targetIdx >= currentIndex ? 1 : -1);
    onSelectLocation(loc);
  };

  // Copy address to clipboard
  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(activeLocation.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  // Variants for smooth directional sliding animation
  const cardSlideVariants: Variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 30 : -30,
      opacity: 0,
      scale: 0.98,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 350, damping: 30 },
        opacity: { duration: 0.25 },
        scale: { duration: 0.25 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -30 : 30,
      opacity: 0,
      scale: 0.98,
      transition: {
        x: { type: "spring" as const, stiffness: 350, damping: 30 },
        opacity: { duration: 0.2 },
      },
    }),
  };

  return (
    <div className="flex flex-col h-full justify-between space-y-4">
      {/* ======================================================================= */}
      {/* HEADER & AUTO-TOUR CONTROL BAR                                          */}
      {/* ======================================================================= */}
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#061e43]/10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#061e43] text-white shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-sans font-bold">
            Operating Offices ({officeLocationsList.length})
          </span>
        </div>

        {/* Auto-Tour Toggle */}
        <button
          type="button"
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-sans font-bold border transition-colors cursor-pointer ${
            isAutoPlaying
              ? "bg-emerald-50 border-emerald-300 text-emerald-800"
              : "bg-white border-[#061e43]/15 text-[#061e43]/70 hover:text-[#061e43] hover:border-[#061e43]/30"
          }`}
          title={isAutoPlaying ? "Pause automatic office tour" : "Play automatic office tour"}
        >
          <Icon
            name={isAutoPlaying ? "Pause" : "Play"}
            className={`w-3 h-3 ${isAutoPlaying ? "text-emerald-600 animate-pulse" : "text-[#2e5994]"}`}
          />
          <span className="hidden sm:inline">
            {isAutoPlaying ? "Touring Active" : "Auto-Tour"}
          </span>
        </button>
      </div>

      {/* ======================================================================= */}
      {/* QUICK LOCATION PILL TABS WITH SMOOTH SLIDING INDICATOR                  */}
      {/* ======================================================================= */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
        {officeLocationsList.map((loc, idx) => {
          const isActive = loc.id === activeLocation.id;
          return (
            <button
              key={loc.id}
              onClick={() => handleTabSelect(loc, idx)}
              className={`relative px-3 py-1.5 rounded-xl text-xs font-sans font-bold transition-colors cursor-pointer shrink-0 flex items-center gap-1.5 ${
                isActive ? "text-white" : "text-[#061e43]/70 hover:text-[#061e43] bg-white/70"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeOfficePillIndicator"
                  className="absolute inset-0 bg-[#061e43] rounded-xl shadow-xs"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10 font-sans text-[10px] opacity-75">
                0{idx + 1}
              </span>
              <span className="relative z-10">{loc.shortName}</span>
            </button>
          );
        })}
      </div>

      {/* ======================================================================= */}
      {/* ANIMATED FEATURED OFFICE CARD                                           */}
      {/* ======================================================================= */}
      <div className="relative min-h-[360px] sm:min-h-[380px] flex-grow flex flex-col justify-between">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeLocation.id}
            custom={direction}
            variants={cardSlideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full h-full bg-white rounded-2xl p-5 sm:p-6 border border-[#061e43]/15 shadow-md flex flex-col justify-between relative overflow-hidden"
          >
            {/* Top Accent Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#061e43] via-[#2e5994] to-emerald-500" />

            {/* Top Row: Station badge and location count */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-sans uppercase tracking-wider font-bold bg-[#061e43] text-white">
                    {activeLocation.badge}
                  </span>
                  <span className="text-[10px] font-sans text-[#061e43]/50 font-bold">
                    LOCATION 0{currentIndex + 1} OF 0{officeLocationsList.length}
                  </span>
                </div>
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-lg sm:text-xl font-bold text-[#061e43] tracking-tight mb-1">
                {activeLocation.name}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#2e5994] mb-3">
                {activeLocation.role}
              </p>

              {/* Engineering Focus Badges */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {activeLocation.focusTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md text-[10.5px] font-medium bg-[#061e43]/5 text-[#061e43] border border-[#061e43]/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Formatted Address Block */}
              <div className="p-3 rounded-xl bg-slate-50 border border-[#061e43]/10 space-y-1 mb-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <Icon name="MapPin" className="w-4 h-4 text-[#2e5994] mt-0.5 shrink-0" />
                    <div className="text-xs text-[#061e43]/85 font-medium leading-relaxed">
                      {activeLocation.addressLines.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  </div>

                  {/* Copy Button */}
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="p-1.5 rounded-lg hover:bg-slate-200/70 text-[#061e43]/70 hover:text-[#061e43] transition-colors cursor-pointer shrink-0"
                    title="Copy full address"
                  >
                    <Icon name={copied ? "Check" : "Copy"} className="w-3.5 h-3.5" />
                  </button>
                </div>

                {copied && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[10px] font-sans text-emerald-600 font-bold pl-6"
                  >
                    Address copied to clipboard!
                  </motion.p>
                )}
              </div>
            </div>

            {/* Bottom Row: Direct Contact Channels & Operating Hours */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-sans pt-3 border-t border-[#061e43]/10">
                {activeLocation.phone && (
                  <a
                    href={`tel:${activeLocation.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#061e43]/5 hover:bg-[#061e43]/10 text-[#061e43] font-bold transition-colors cursor-pointer"
                  >
                    <Icon name="Phone" className="w-3.5 h-3.5 text-[#2e5994]" />
                    <span>{activeLocation.phone}</span>
                  </a>
                )}

                {activeLocation.email && (
                  <a
                    href={`mailto:${activeLocation.email}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#061e43]/5 hover:bg-[#061e43]/10 text-[#061e43] font-bold transition-colors cursor-pointer"
                  >
                    <Icon name="Mail" className="w-3.5 h-3.5 text-[#2e5994]" />
                    <span className="truncate max-w-[170px] sm:max-w-[220px]">
                      {activeLocation.email}
                    </span>
                  </a>
                )}

                <div className="text-[10.5px] text-[#061e43]/60 flex items-center gap-1">
                  <Icon name="Clock" className="w-3 h-3 text-[#2e5994]" />
                  <span>{activeLocation.hours}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ======================================================================= */}
      {/* NAVIGATION CONTROLS: PREV / NEXT / PAGINATION DOTS                      */}
      {/* ======================================================================= */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={handlePrev}
          className="px-3 py-2 rounded-xl border border-[#061e43]/15 bg-white hover:bg-[#061e43] hover:text-white text-[#061e43] text-xs font-sans font-bold transition-all shadow-2xs flex items-center gap-1 cursor-pointer active:scale-95"
          title="Previous Location"
        >
          <Icon name="ChevronLeft" className="w-4 h-4" />
          <span>Prev</span>
        </button>

        {/* Dynamic Pagination Dots */}
        <div className="flex items-center gap-1.5">
          {officeLocationsList.map((loc, idx) => {
            const isActive = loc.id === activeLocation.id;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => handleTabSelect(loc, idx)}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  isActive
                    ? "w-6 h-2 bg-[#061e43]"
                    : "w-2 h-2 bg-[#061e43]/20 hover:bg-[#061e43]/40"
                }`}
                title={`Go to ${loc.name}`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="px-3 py-2 rounded-xl border border-[#061e43]/15 bg-white hover:bg-[#061e43] hover:text-white text-[#061e43] text-xs font-sans font-bold transition-all shadow-2xs flex items-center gap-1 cursor-pointer active:scale-95"
          title="Next Location"
        >
          <span>Next</span>
          <Icon name="ChevronRight" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

