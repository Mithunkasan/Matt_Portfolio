"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";

export function ScrollProgress() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#061e43] via-blue-600 to-cyan-500 z-[60] origin-left pointer-events-none will-change-transform shadow-[0_1px_8px_rgba(6,30,67,0.25)]"
      style={{ scaleX }}
    />
  );
}
