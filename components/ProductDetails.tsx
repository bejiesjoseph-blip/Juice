"use client";

import React from "react";
import { motion } from "framer-motion";
import { Product } from "@/data/products";
import {
  Sparkles,
  Droplets,
  ShieldCheck,
  ThermometerSnowflake,
  Sun,
  Leaf,
  Layers,
  Award,
} from "lucide-react";

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  return (
    <section id="details" className="relative py-28 sm:py-36 px-6 sm:px-8 max-w-7xl mx-auto z-20">
      {/* Background radial gradient accent */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[160px] opacity-20 pointer-events-none"
        style={{ background: product.themeColor }}
      />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-20 sm:mb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold tracking-wider text-white uppercase mb-5"
        >
          <Leaf className="w-3.5 h-3.5 text-amber-300" />
          <span>Crafted By Nature • Refined By Science</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-tight"
        >
          Every drop holds a story of pure origin.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-lg sm:text-xl text-white/80 leading-relaxed font-normal"
        >
          {product.description}
        </motion.p>
      </div>

      {/* Grid: Details & Freshness Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
        {/* Card 1: Details Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative group rounded-3xl p-8 sm:p-12 bg-black/40 backdrop-blur-2xl border border-white/15 hover:border-white/30 transition-all duration-500 overflow-hidden shadow-2xl flex flex-col justify-between"
        >
          {/* Subtle top corner ambient glow */}
          <div
            className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-[70px] opacity-25 group-hover:opacity-40 transition-opacity"
            style={{ background: product.themeColor }}
          />

          <div>
            <div className="flex items-center justify-between mb-8">
              <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-amber-300">
                <Sun className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-white/10 text-white/70">
                Harvest Protocol
              </span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-snug">
              {product.detailsSection.title}
            </h3>

            <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed font-normal">
              {product.detailsSection.description}
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-white/80 bg-white/5 rounded-xl px-4 py-2 border border-white/10">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Single Origin Harvest</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-white/80 bg-white/5 rounded-xl px-4 py-2 border border-white/10">
              <Droplets className="w-4 h-4 text-sky-400" />
              <span>Zero Artificial Essence</span>
            </div>
          </div>
        </motion.div>

        {/* Card 2: Freshness Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative group rounded-3xl p-8 sm:p-12 bg-black/40 backdrop-blur-2xl border border-white/15 hover:border-white/30 transition-all duration-500 overflow-hidden shadow-2xl flex flex-col justify-between"
        >
          <div
            className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-[70px] opacity-25 group-hover:opacity-40 transition-opacity"
            style={{ background: product.themeColor }}
          />

          <div>
            <div className="flex items-center justify-between mb-8">
              <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-cyan-300">
                <ThermometerSnowflake className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-white/10 text-white/70">
                Cold-Chain Certified
              </span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-snug">
              {product.freshnessSection.title}
            </h3>

            <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed font-normal">
              {product.freshnessSection.description}
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-white/80 bg-white/5 rounded-xl px-4 py-2 border border-white/10">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>HPP Pascalization</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-white/80 bg-white/5 rounded-xl px-4 py-2 border border-white/10">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Live Enzymes Intact</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Nutrition & Specs Banner */}
      <motion.div
        id="nutrition"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="mt-12 rounded-3xl p-8 sm:p-12 bg-black/50 backdrop-blur-3xl border border-white/15 shadow-2xl relative overflow-hidden"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Layers className="w-4 h-4" />
              <span>Lab Grade Purity Breakdown</span>
            </div>
            <h4 className="text-2xl sm:text-3xl font-black text-white">
              {product.name} Botanical Profile
            </h4>
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-12 w-full md:w-auto">
            {product.stats.map((item, idx) => (
              <div
                key={idx}
                className="text-center p-4 rounded-2xl bg-white/5 border border-white/10"
              >
                <div className="text-2xl sm:text-4xl font-black text-amber-300">
                  {item.val}
                </div>
                <div className="text-xs uppercase font-bold tracking-wider text-white/60 mt-1">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
