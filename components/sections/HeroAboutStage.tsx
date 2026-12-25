"use client";

import React, { useRef } from "react";
import { useScroll } from "framer-motion";
import { Hero } from "./Hero";
import { About } from "./About";

export function HeroAboutStage() {
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={stageRef} className="relative overflow-x-clip lg:h-[240vh]">
      {/* Navigation anchors synchronized with transition phases */}
      <span id="home" className="absolute top-0 left-0 pointer-events-none" />
      <span
        id="about"
        className="absolute top-[52vh] lg:top-[60vh] left-0 pointer-events-none"
      />

      <Hero scrollYProgress={scrollYProgress} />
      <About scrollYProgress={scrollYProgress} />
    </div>
  );
}
