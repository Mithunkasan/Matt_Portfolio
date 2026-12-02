"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const FLUID_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface CardAnimationProps {
  children: React.ReactNode;
  index?: number;
  className?: string;
}

/**
 * Rummy Card-Shuffle-Style Animation:
 * Cards deal in from an offset fanned deck position with alternating tilt
 * and snap cleanly into their grid slot.
 */
export function RummyShuffleCard({ children, index = 0, className = "" }: CardAnimationProps) {
  const shouldReduceMotion = useReducedMotion();
  const colOffset = (index % 3) - 1; // -1, 0, 1
  const tilt = index % 2 === 0 ? -5 : 5;

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={`will-change-transform ${className}`}
      initial={{
        opacity: 0,
        x: colOffset * -36,
        y: 36,
        rotate: tilt,
        scale: 0.92,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        rotate: 0,
        scale: 1,
      }}
      whileHover={{
        y: -6,
        rotate: index % 2 === 0 ? -0.6 : 0.6,
        transition: { duration: 0.25, ease: FLUID_EASE },
      }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.6,
        delay: Math.min((index % 6) * 0.06, 0.35),
        ease: FLUID_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Rolling & Rotating Card Animation:
 * Cards roll smoothly into view with a subtle 3D perspective rotation.
 */
export function RollingCard({ children, index = 0, className = "" }: CardAnimationProps) {
  const shouldReduceMotion = useReducedMotion();
  const fromLeft = index % 2 === 0;

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={`will-change-transform ${className}`}
      style={{ perspective: 900 }}
      initial={{
        opacity: 0,
        x: fromLeft ? -28 : 28,
        rotateZ: fromLeft ? -6 : 6,
        rotateY: fromLeft ? -14 : 14,
        scale: 0.94,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        rotateZ: 0,
        rotateY: 0,
        scale: 1,
      }}
      whileHover={{
        y: -5,
        rotateZ: fromLeft ? 0.5 : -0.5,
        transition: { duration: 0.25, ease: FLUID_EASE },
      }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay: Math.min((index % 5) * 0.07, 0.35),
        ease: FLUID_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Image Accordion-Style Reveal Animation:
 * Expands smoothly from a compact horizontal/vertical fold into full card view.
 */
export function AccordionRevealCard({ children, index = 0, className = "" }: CardAnimationProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={`will-change-transform ${className}`}
      style={{ transformOrigin: "top center" }}
      initial={{
        opacity: 0,
        scaleY: 0.84,
        scaleX: 0.96,
        y: 28,
      }}
      whileInView={{
        opacity: 1,
        scaleY: 1,
        scaleX: 1,
        y: 0,
      }}
      whileHover={{
        scale: 1.015,
        transition: { duration: 0.25, ease: FLUID_EASE },
      }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.6,
        delay: Math.min((index % 4) * 0.08, 0.3),
        ease: FLUID_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smooth Card Reveal & Stacking Effect:
 * Cards rise and unstack smoothly with subtle depth scaling.
 */
export function StackRevealCard({ children, index = 0, className = "" }: CardAnimationProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={`will-change-transform ${className}`}
      style={{ transformOrigin: "bottom center" }}
      initial={{
        opacity: 0,
        y: 44 + (index % 3) * 10,
        scale: 0.93,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      whileHover={{
        y: -5,
        scale: 1.01,
        transition: { duration: 0.25, ease: FLUID_EASE },
      }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.62,
        delay: Math.min((index % 6) * 0.07, 0.35),
        ease: FLUID_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smooth Section Entrance Wrapper:
 * Ensures each section enters the viewport fluidly without layout jumps.
 */
export function SectionEntrance({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.01, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.55, ease: FLUID_EASE }}
    >
      {children}
    </motion.div>
  );
}
