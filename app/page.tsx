"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/common/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { TechStack } from "@/components/sections/TechStack";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { GlobalPresence } from "@/components/sections/GlobalPresence";
import { InternalProducts } from "@/components/sections/InternalProducts";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { DevelopmentProcess } from "@/components/sections/DevelopmentProcess";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/common/Footer";
import { IntroHeader } from "@/components/sections/IntroHeader";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [targetCoords, setTargetCoords] = useState({ left: 0, top: 12, width: 40, height: 40 });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);

      // If we haven't successfully measured target left yet, try again
      const target = document.getElementById("navbar-logo-target");
      if (target) {
        const rect = target.getBoundingClientRect();
        if (rect.left > 0) {
          setTargetCoords({
            left: rect.left,
            top: 12,
            width: rect.width || 40,
            height: rect.height || 40
          });
        }
      }
    };

    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });

      const target = document.getElementById("navbar-logo-target");
      if (target) {
        const rect = target.getBoundingClientRect();
        if (rect.left > 0) {
          setTargetCoords({
            left: rect.left,
            top: 12,
            width: rect.width || 40,
            height: rect.height || 40
          });
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    // Initial measurements
    handleScroll();
    handleResize();

    // Re-measure after a tiny delay to ensure proper layout styling is applied
    const timeoutId = setTimeout(handleResize, 100);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      clearTimeout(timeoutId);
    };
  }, []);

  const windowHeight = windowSize.height || 800;
  const windowWidth = windowSize.width || 1200;

  // Calculate dynamic navbar height based on header DOM element
  const [navbarHeight, setNavbarHeight] = useState(80);
  useEffect(() => {
    const headerEl = document.querySelector("header");
    if (headerEl) {
      setNavbarHeight(headerEl.getBoundingClientRect().height || 80);
    }
  }, [scrollY, windowSize]);

  const threshold = windowHeight - navbarHeight;
  const p = Math.min(1, Math.max(0, scrollY / (threshold || 720)));

  // Logo starting position (centered at 35% viewport height)
  const startSize = 128;
  const startCenterX = windowWidth / 2;
  const startCenterY = windowHeight * 0.35;
  const startBorder = 4;

  // Logo ending position in the navbar
  const targetX = targetCoords.left > 0 
    ? targetCoords.left + targetCoords.width / 2 
    : Math.max(24, (windowWidth - 1280) / 2 + 24) + 20;
  const targetY = targetCoords.top + targetCoords.height / 2;
  const targetSize = targetCoords.width;
  const targetBorder = 0;

  // Current animated values
  const currentSize = startSize + p * (targetSize - startSize);
  const currentCenterX = startCenterX + p * (targetX - startCenterX);
  const currentCenterY = startCenterY + p * (targetY - startCenterY);
  const currentBorder = startBorder + p * (targetBorder - startBorder);

  const floatingLeft = currentCenterX - currentSize / 2;
  const floatingTop = currentCenterY - currentSize / 2;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Full-Screen Video Intro Header */}
      <IntroHeader scrollY={scrollY} threshold={threshold} windowHeight={windowHeight} />

      {/* Floating Animating Logo */}
      {isClient && scrollY < threshold && (
        <div
          className="fixed rounded-full overflow-hidden flex items-center justify-center bg-slate-900 shadow-2xl pointer-events-none select-none"
          style={{
            left: `${floatingLeft}px`,
            top: `${floatingTop}px`,
            width: `${currentSize}px`,
            height: `${currentSize}px`,
            borderWidth: `${currentBorder}px`,
            borderColor: `rgba(255, 255, 255, ${1 - p})`,
            zIndex: 50,
          }}
        >
          <div className="relative w-full h-full p-2 flex items-center justify-center">
            <img
              src="/logo.png"
              alt="Matt Engineering Solutions Logo"
              className="object-contain w-full h-full animate-[pulse_3s_infinite_alternate]"
            />
          </div>
        </div>
      )}

      {/* Main Page Content (Slides Up over the video intro) */}
      <div className="relative mt-[100vh] z-10 bg-white dark:bg-slate-950 shadow-2xl transition-colors duration-300 flex flex-col flex-grow">
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <TrustedBy />
          <About />
          <Services />
          <TechStack />
          <FeaturedProjects />
          <GlobalPresence />
          <InternalProducts />
          <WhyChooseUs />
          <DevelopmentProcess />
          <Testimonials />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
