"use client";

import React, { createContext, useContext } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface FadeInProps {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right" | "none";
  delay?: number;
  duration?: number;
  className?: string;
  viewportOffset?: number;
  once?: boolean;
}

const StaggerContext = createContext(false);

export function Stagger({ children, delay = 0.05, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <StaggerContext.Provider value={true}>
      <motion.div
        className={className}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={{
          visible: {
            transition: {
              staggerChildren: delay,
            },
          },
        }}
      >
        {children}
      </motion.div>
    </StaggerContext.Provider>
  );
}

export function FadeIn({
  children,
  direction = "up",
  delay = 0,
  duration = 0.6,
  className = "",
  viewportOffset = -50,
  once = true,
}: FadeInProps) {
  const shouldReduceMotion = useReducedMotion();
  const isInStagger = useContext(StaggerContext);

  const directionOffset = 24;

  const getVariants = () => {
    if (shouldReduceMotion) {
      return {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration } },
      };
    }

    const offsets = {
      up: { y: directionOffset },
      down: { y: -directionOffset },
      left: { x: directionOffset },
      right: { x: -directionOffset },
      none: {},
    };

    return {
      hidden: {
        opacity: 0,
        ...offsets[direction],
      },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: {
          type: "spring" as const,
          damping: 20,
          stiffness: 100,
          duration,
          delay,
        },
      },
    };
  };

  const variants = getVariants();

  if (isInStagger) {
    return (
      <motion.div className={className} variants={variants}>
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: `${viewportOffset}px` }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
