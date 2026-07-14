"use client";

import React, { useState } from "react";
import { officialWebsites, internalProducts } from "@/data/portfolioData";
import { ProductCard } from "../cards/ProductCard";
import { FadeIn } from "../animations/FadeIn";
import { motion, AnimatePresence } from "framer-motion";

export function InternalProducts() {
  const [activeTab, setActiveTab] = useState<"products" | "websites">("products");

  return (
    <section
      id="products"
      className="py-24 bg-slate-950 border-b border-slate-900 transition-colors duration-300 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="text-center space-y-4 mb-12">
          <FadeIn direction="up">
            <span className="text-xs uppercase tracking-widest font-black text-cyan-400">
              Our Products & Properties
            </span>
          </FadeIn>
          <FadeIn direction="up" delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Enterprise Ecosystem Solutions
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="text-sm text-slate-400 max-w-xl mx-auto">
              Showcasing proprietary SaaS applications and secondary web properties developed and maintained by Matt Engineering Solutions.
            </p>
          </FadeIn>
        </div>

        {/* Tab Toggle */}
        <div className="flex justify-center mb-10">
          <div className="bg-slate-900/60 border border-slate-800/40 p-1 rounded-xl flex gap-1 backdrop-blur-sm">
            <button
              onClick={() => setActiveTab("products")}
              className={`relative px-6 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer focus:outline-none ${
                activeTab === "products" ? "text-white" : "text-slate-450 hover:text-white"
              }`}
            >
              {activeTab === "products" && (
                <motion.span
                  layoutId="productTabBg"
                  className="absolute inset-0 bg-cyan-500 rounded-lg -z-10 shadow-md"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
              Internal SaaS Applications
            </button>
            <button
              onClick={() => setActiveTab("websites")}
              className={`relative px-6 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer focus:outline-none ${
                activeTab === "websites" ? "text-white" : "text-slate-450 hover:text-white"
              }`}
            >
              {activeTab === "websites" && (
                <motion.span
                  layoutId="productTabBg"
                  className="absolute inset-0 bg-cyan-500 rounded-lg -z-10 shadow-md"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
              Official Websites Portfolio
            </button>
          </div>
        </div>

        {/* Dynamic Display Panel with Premium AnimatePresence & layout transitions */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto min-h-[400px]"
        >
          <AnimatePresence mode="popLayout">
            {activeTab === "products" ? (
              internalProducts.map((prod, idx) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 0.96 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 260, 
                    damping: 25, 
                    delay: idx * 0.04 
                  }}
                  key={prod.title}
                  className="h-full"
                >
                  <ProductCard item={prod} index={idx} type="product" />
                </motion.div>
              ))
            ) : (
              officialWebsites.map((web, idx) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 0.96 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 260, 
                    damping: 25, 
                    delay: idx * 0.04 
                  }}
                  key={web.title}
                  className="h-full"
                >
                  <ProductCard item={web} index={idx} type="website" />
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
