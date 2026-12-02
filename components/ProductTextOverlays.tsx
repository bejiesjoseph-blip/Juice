"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import { Product } from "@/data/products";
import { Sparkles, Zap, Award, Flame } from "lucide-react";

interface ProductTextOverlaysProps {
  product: Product;
  scrollYProgress: MotionValue<number>;
}

export default function ProductTextOverlays({
  product,
  scrollYProgress,
}: ProductTextOverlaysProps) {
  // Section 1: Hero Intro on clean background/swirl (Visible from 0 to 0.18)
  const opacity1 = useTransform(scrollYProgress, [0, 0.06, 0.13, 0.19], [1, 1, 0.35, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.19], [0, -45]);
  const scale1 = useTransform(scrollYProgress, [0, 0.19], [1, 0.95]);

  // Section 2: Bottle Emerging from Swirl (Visible from 0.17 to 0.46)
  const opacity2 = useTransform(scrollYProgress, [0.17, 0.25, 0.38, 0.46], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.17, 0.25, 0.46], [36, 0, -36]);
  const x2 = useTransform(scrollYProgress, [0.17, 0.25, 0.46], [-28, 0, -10]);

  // Section 3: Orbiting Fruit & Vitality (Visible from 0.44 to 0.74)
  const opacity3 = useTransform(scrollYProgress, [0.44, 0.52, 0.66, 0.74], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.44, 0.52, 0.74], [36, 0, -36]);
  const x3 = useTransform(scrollYProgress, [0.44, 0.52, 0.74], [28, 0, 10]);

  // Section 4: Explosive Splash Climax (Visible from 0.71 to 1.0)
  const opacity4 = useTransform(scrollYProgress, [0.71, 0.79, 0.94, 1], [0, 1, 1, 0.7]);
  const y4 = useTransform(scrollYProgress, [0.71, 0.79, 1], [36, 0, -10]);
  const scale4 = useTransform(scrollYProgress, [0.71, 0.79, 1], [0.96, 1, 1]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-6 sm:p-10 md:p-14 max-w-7xl mx-auto">
      {/* SECTION 1: Hero Center/Top */}
      <motion.div
        style={{ opacity: opacity1, y: y1, scale: scale1 }}
        className="w-full pt-16 sm:pt-20 flex flex-col items-center text-center select-none"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold tracking-wide text-white/95 mb-3 shadow-lg shadow-black/20">
          <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
          <span>The Next Generation Cold Pressed</span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] leading-[0.95] text-white">
          {product.section1.title}
        </h1>

        <p className="mt-3 text-lg sm:text-xl md:text-2xl font-medium tracking-tight text-white/90 max-w-xl drop-shadow-md">
          {product.section1.subtitle}
        </p>

        {/* Feature Badges */}
        <div className="mt-4 flex flex-wrap justify-center gap-2 sm:gap-3">
          {product.features.map((feat, i) => (
            <span
              key={i}
              className="px-3.5 py-1 rounded-full text-xs font-semibold bg-black/50 backdrop-blur-md border border-white/20 text-white shadow-md"
            >
              ✓ {feat}
            </span>
          ))}
        </div>
      </motion.div>

      {/* SECTION 2: Left Aligned Feature Narrative */}
      <motion.div
        style={{ opacity: opacity2, y: y2, x: x2 }}
        className="absolute top-1/2 -translate-y-1/2 left-6 sm:left-10 md:left-14 max-w-sm sm:max-w-md lg:max-w-lg select-none"
      >
        <div className="p-6 sm:p-8 rounded-3xl bg-black/60 backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <div className="w-10 h-10 rounded-2xl bg-amber-400/25 border border-amber-400/40 flex items-center justify-center text-amber-300 mb-4 shadow-inner">
            <Award className="w-5 h-5" />
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
            {product.section2.title}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-white/85 leading-relaxed font-normal">
            {product.section2.subtitle}
          </p>

          <div className="mt-6 pt-5 border-t border-white/15 flex items-center gap-6">
            {product.stats.slice(0, 2).map((s, idx) => (
              <div key={idx}>
                <div className="text-2xl font-black text-amber-300">{s.val}</div>
                <div className="text-xs uppercase font-bold text-white/70 tracking-wider">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* SECTION 3: Right Aligned Energy & Vitality */}
      <motion.div
        style={{ opacity: opacity3, y: y3, x: x3 }}
        className="absolute top-1/2 -translate-y-1/2 right-6 sm:right-10 md:right-14 max-w-sm sm:max-w-md lg:max-w-lg select-none text-right"
      >
        <div className="p-6 sm:p-8 rounded-3xl bg-black/60 backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] text-left sm:text-right">
          <div className="w-10 h-10 rounded-2xl bg-orange-400/25 border border-orange-400/40 flex items-center justify-center text-orange-400 mb-4 ml-0 sm:ml-auto shadow-inner">
            <Zap className="w-5 h-5" />
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
            {product.section3.title}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-white/85 leading-relaxed font-normal">
            {product.section3.subtitle}
          </p>

          <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-start sm:justify-end gap-6">
            <div className="text-left sm:text-right">
              <div className="text-2xl font-black text-white">0% Heated</div>
              <div className="text-xs uppercase font-bold text-white/70 tracking-wider">
                Raw Cold-Press
              </div>
            </div>
            <div className="text-left sm:text-right">
              <div className="text-2xl font-black text-amber-300">
                {product.stats[2]?.val || "100%"}
              </div>
              <div className="text-xs uppercase font-bold text-white/70 tracking-wider">
                {product.stats[2]?.label || "Purity"}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* SECTION 4: Final Punchline / Bottom Center */}
      <motion.div
        style={{ opacity: opacity4, y: y4, scale: scale4 }}
        className="w-full pb-24 sm:pb-24 flex flex-col items-center text-center select-none"
      >
        <div className="p-6 sm:p-8 rounded-3xl bg-black/65 backdrop-blur-2xl border border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.6)] max-w-xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-bold uppercase tracking-widest mb-2 border border-orange-500/30">
            <Flame className="w-3.5 h-3.5 text-orange-400" />
            <span>Uncompromising Standard</span>
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            {product.section4.title}
          </h2>

          <p className="mt-2 text-xs sm:text-sm text-white/80 font-medium max-w-md mx-auto">
            Experience the unfiltered truth of real fruit. No shortcuts, no concentrates, no chemical stabilizers.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
