"use client";

import React, { useState } from "react";
import { officialWebsites, internalProducts } from "@/data/portfolioData";
import { ProductCard } from "../cards/ProductCard";
import { FadeIn } from "../animations/FadeIn";
import { StackRevealCard } from "../animations/CardAnimations";
import { motion, AnimatePresence } from "framer-motion";

export function InternalProducts() {
  const [activeTab, setActiveTab] = useState<"products" | "websites">("products");

  return (
    <section
      id="products"
      className="py-24 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Block */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
          <FadeIn direction="up">
            <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight">
              Enterprise Ecosystem & SaaS Platforms
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="text-xs sm:text-sm text-[#061e43]/75 leading-relaxed font-normal max-w-2xl mx-auto">
              Showcasing proprietary SaaS applications and secondary web properties developed, maintained, and operated globally by Matt Engineering Solutions.
            </p>
          </FadeIn>
        </div>

        {/* Tab Toggle */}
        <div className="flex justify-center mb-10">
          <div className="bg-white border border-[#061e43]/15 p-1.5 rounded-2xl flex flex-wrap justify-center gap-1.5 backdrop-blur-md shadow-2xs">
            <button
              onClick={() => setActiveTab("products")}
              className={`relative px-4 sm:px-6 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer focus:outline-none ${
                activeTab === "products" ? "text-white" : "text-[#061e43]/70 hover:text-[#061e43]"
              }`}
            >
              {activeTab === "products" && (
                <motion.span
                  layoutId="productTabBg"
                  className="absolute inset-0 bg-[#061e43] rounded-xl -z-10 shadow-xs"
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                />
              )}
              Internal SaaS Applications
            </button>
            <button
              onClick={() => setActiveTab("websites")}
              className={`relative px-4 sm:px-6 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer focus:outline-none ${
                activeTab === "websites" ? "text-white" : "text-[#061e43]/70 hover:text-[#061e43]"
              }`}
            >
              {activeTab === "websites" && (
                <motion.span
                  layoutId="productTabBg"
                  className="absolute inset-0 bg-[#061e43] rounded-xl -z-10 shadow-xs"
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                />
              )}
              Official Websites Portfolio
            </button>
          </div>
        </div>

        {/* Dynamic Display Grid — Smooth Card Reveal & Stacking */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {activeTab === "products"
              ? internalProducts.map((prod, idx) => (
                  <StackRevealCard key={prod.title} index={idx} className="h-full">
                    <ProductCard item={prod} index={idx} type="product" />
                  </StackRevealCard>
                ))
              : officialWebsites.map((web, idx) => (
                  <StackRevealCard key={web.title} index={idx} className="h-full">
                    <ProductCard item={web} index={idx} type="website" />
                  </StackRevealCard>
                ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
