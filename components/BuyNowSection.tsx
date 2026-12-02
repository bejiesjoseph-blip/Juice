"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/data/products";
import {
  ShoppingBag,
  Truck,
  RotateCcw,
  Check,
  Plus,
  Minus,
  Sparkles,
  Shield,
  Zap,
} from "lucide-react";

interface BuyNowSectionProps {
  product: Product;
}

export default function BuyNowSection({ product }: BuyNowSectionProps) {
  const [quantity, setQuantity] = useState<number>(1);
  const [added, setAdded] = useState<boolean>(false);

  const priceNumeric = parseInt(product.buyNowSection.price.replace(/[^\d]/g, ""), 10) || 120;
  const totalPrice = priceNumeric * quantity;

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 3500);
  };

  return (
    <section id="buy-now" className="relative py-24 sm:py-32 px-6 sm:px-8 max-w-6xl mx-auto z-20">
      {/* Background illumination */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-[180px] opacity-25 pointer-events-none"
        style={{ background: product.themeColor }}
      />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-3xl p-8 sm:p-14 lg:p-16 bg-black/60 backdrop-blur-3xl border border-white/20 shadow-[0_30px_90px_rgba(0,0,0,0.6)] overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Product Info & Commerce (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-bold uppercase tracking-widest border border-orange-500/30">
              <Zap className="w-3.5 h-3.5" />
              <span>Priority Cold-Chain Express</span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-none">
              Order {product.name}
            </h2>

            <p className="text-base sm:text-lg text-white/80 font-normal">
              {product.subName} Bottled fresh at our local pressery upon order confirmation.
            </p>

            {/* Processing badges */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {product.buyNowSection.processingParams.map((param, i) => (
                <span
                  key={i}
                  className="px-3.5 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white/90"
                >
                  ⚡ {param}
                </span>
              ))}
            </div>

            {/* Delivery & Return Policies */}
            <div className="pt-6 space-y-3.5 border-t border-white/10">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5 text-amber-300">
                  <Truck className="w-4 h-4" />
                </div>
                <div className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  <span className="font-semibold text-white">Delivery Promise: </span>
                  {product.buyNowSection.deliveryPromise}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5 text-emerald-400">
                  <RotateCcw className="w-4 h-4" />
                </div>
                <div className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  <span className="font-semibold text-white">Return & Freshness Guarantee: </span>
                  {product.buyNowSection.returnPolicy}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Checkout Box (5 cols) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl p-6 sm:p-8 bg-white/5 border border-white/15 backdrop-blur-xl shadow-xl flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs uppercase font-bold text-white/50 tracking-wider">
                  Pricing
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-5xl font-black text-white tracking-tight">
                    ₹{totalPrice}
                  </span>
                  <span className="text-sm font-medium text-white/60">
                    {quantity > 1 ? `(${product.buyNowSection.price} x ${quantity})` : product.buyNowSection.unit}
                  </span>
                </div>
                <p className="text-[11px] text-white/50 mt-1">
                  Inclusive of all cold-box insulated packaging & taxes
                </p>
              </div>

              {/* Quantity selector */}
              <div>
                <label className="text-xs uppercase font-bold text-white/60 tracking-wider block mb-2">
                  Select Pack Quantity
                </label>
                <div className="flex items-center justify-between bg-black/40 border border-white/15 rounded-xl p-1.5">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 active:scale-95 flex items-center justify-center text-white transition-all"
                  >
                    <Minus className="w-4 h-4" />
                  </button>

                  <span className="font-bold text-lg text-white px-4">
                    {quantity} {quantity === 1 ? "Bottle" : "Bottles"}
                  </span>

                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 active:scale-95 flex items-center justify-center text-white transition-all"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleAddToCart}
                disabled={added}
                className="w-full relative group overflow-hidden rounded-2xl p-[1px] transition-transform duration-300 active:scale-[0.98] focus:outline-none"
              >
                <span
                  className="absolute inset-0 rounded-2xl blur-[4px] opacity-80 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: "linear-gradient(90deg, #FF9800 0%, #FF5722 50%, #E91E63 100%)",
                  }}
                />
                <span className="relative flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-black/80 group-hover:bg-black/60 text-white font-bold text-base tracking-wide transition-colors">
                  {added ? (
                    <>
                      <Check className="w-5 h-5 text-emerald-400" />
                      <span>Added to Cold Tote!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5 text-amber-400 group-hover:rotate-6 transition-transform" />
                      <span>Add to Bag • ₹{totalPrice}</span>
                    </>
                  )}
                </span>
              </button>

              {/* Trust Badge */}
              <div className="flex items-center justify-center gap-2 text-[11px] text-white/50 text-center">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero Risk • 100% Cold-Chain Freshness Lock</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
