"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products, Product } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import ProductDetails from "@/components/ProductDetails";
import BuyNowSection from "@/components/BuyNowSection";
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const currentProduct: Product = products[currentIndex];

  const prevIndex = (currentIndex - 1 + products.length) % products.length;
  const nextIndex = (currentIndex + 1) % products.length;

  const nextProduct = products[nextIndex];
  const prevProduct = products[prevIndex];

  // Reset scroll to top on flavor change and sync CSS gradient variables
  useEffect(() => {
    window.scrollTo(0, 0);

    // Update custom CSS variables and body style for smooth color theme shift
    if (typeof document !== "undefined") {
      document.documentElement.style.setProperty(
        "--product-gradient",
        currentProduct.gradient
      );
      document.documentElement.style.setProperty(
        "--theme-color",
        currentProduct.themeColor
      );
      document.body.style.background = currentProduct.gradient;
    }
  }, [currentIndex, currentProduct.gradient, currentProduct.themeColor]);

  const handlePrevFlavor = () => {
    setCurrentIndex(prevIndex);
  };

  const handleNextFlavor = () => {
    setCurrentIndex(nextIndex);
  };

  return (
    <div className="relative min-h-screen text-white overflow-x-clip">
      {/* Top Navigation */}
      <Navbar currentThemeColor={currentProduct.themeColor} />

      {/* Main Orchestration with AnimatePresence for seamless flavor swapping */}
      <AnimatePresence mode="wait">
        <motion.main
          key={currentProduct.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="relative w-full"
        >
          {/* 1. Scrollytelling HTML5 Canvas Image Sequence */}
          <ProductBottleScroll product={currentProduct} />

          {/* 2. Visual Storytelling & Botanical Details */}
          <ProductDetails product={currentProduct} />

          {/* 3. Commerce & Cold-Chain Purchase Section */}
          <BuyNowSection product={currentProduct} />

          {/* 4. Large Slanted-Edge Next Flavor Journey CTA */}
          <section className="relative py-20 px-6 sm:px-8 max-w-5xl mx-auto z-20">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative text-center"
            >
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/70 mb-4">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Continue The Sensory Exploration</span>
              </div>

              {/* Slanted-edge interactive banner button */}
              <button
                onClick={handleNextFlavor}
                aria-label={`Next Flavor: ${nextProduct.name}`}
                className="group relative w-full overflow-hidden rounded-3xl p-[1px] transition-all duration-500 hover:scale-[1.01] active:scale-[0.99] focus:outline-none"
              >
                {/* Glow border */}
                <div
                  className="absolute inset-0 rounded-3xl blur-md opacity-70 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `linear-gradient(135deg, ${nextProduct.themeColor} 0%, #FFFFFF 100%)`,
                  }}
                />

                {/* Inner slanted surface */}
                <div className="relative rounded-3xl bg-black/85 backdrop-blur-3xl px-8 py-12 sm:py-16 flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden">
                  {/* Diagonal accent slash */}
                  <div
                    className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full blur-[90px] opacity-35 group-hover:opacity-55 transition-opacity pointer-events-none"
                    style={{ background: nextProduct.themeColor }}
                  />

                  <div className="text-left z-10">
                    <span className="text-xs uppercase font-extrabold tracking-widest text-white/50 block mb-1">
                      Next Batch Selection
                    </span>
                    <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight flex items-center gap-3">
                      <span>Experience {nextProduct.name}</span>
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-white/75">
                      {nextProduct.subName} • {nextProduct.price}
                    </p>
                  </div>

                  {/* Slanted Action Pill */}
                  <div className="z-10 flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-black font-extrabold text-base tracking-wide shadow-2xl group-hover:bg-amber-300 transition-colors">
                    <span>Shift Flavor</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </div>
              </button>
            </motion.div>
          </section>
        </motion.main>
      </AnimatePresence>

      {/* Floating Left Arrow (Prev Flavor) */}
      <button
        onClick={handlePrevFlavor}
        aria-label={`Previous Flavor: ${prevProduct.name}`}
        className="fixed left-4 sm:left-6 top-1/2 -translate-y-1/2 z-40 p-3 sm:p-4 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-xl border border-white/20 text-white/80 hover:text-white transition-all duration-300 shadow-2xl hover:scale-110 active:scale-95 group focus:outline-none"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-x-0.5 transition-transform" />
        <span className="sr-only">Previous Flavor: {prevProduct.name}</span>
      </button>

      {/* Floating Right Arrow (Next Flavor) */}
      <button
        onClick={handleNextFlavor}
        aria-label={`Next Flavor: ${nextProduct.name}`}
        className="fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-40 p-3 sm:p-4 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-xl border border-white/20 text-white/80 hover:text-white transition-all duration-300 shadow-2xl hover:scale-110 active:scale-95 group focus:outline-none"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-0.5 transition-transform" />
        <span className="sr-only">Next Flavor: {nextProduct.name}</span>
      </button>

      {/* Fixed Bottom-Center Flavor Selector Pill */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 select-none">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-1.5 p-1.5 rounded-full bg-black/75 backdrop-blur-2xl border border-white/20 shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
        >
          {products.map((p, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={p.id}
                onClick={() => setCurrentIndex(idx)}
                className={`relative px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 flex items-center gap-2 focus:outline-none ${
                  isActive
                    ? "text-black shadow-lg"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
              >
                {/* Active Indicator Background */}
                {isActive && (
                  <motion.div
                    layoutId="activeFlavorPill"
                    className="absolute inset-0 rounded-full bg-white"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                {/* Flavor Color Dot */}
                <span
                  className="relative z-10 w-2.5 h-2.5 rounded-full border border-black/20"
                  style={{ background: p.themeColor }}
                />
                <span className="relative z-10">{p.name}</span>
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
