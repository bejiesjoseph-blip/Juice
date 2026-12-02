"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  currentThemeColor?: string;
  onOrderNowClick?: () => void;
}

export default function Navbar({ currentThemeColor = "#FFB74D", onOrderNowClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToBuy = () => {
    if (onOrderNowClick) {
      onOrderNowClick();
    } else {
      const el = document.getElementById("buy-now");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/60 backdrop-blur-2xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.3)] py-3.5"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a
          href="#"
          className="group flex items-center space-x-3 focus:outline-none"
        >
          {/* Abstract Lightning / Banana SVG Icon */}
          <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-pink-500 p-[1.5px] shadow-lg shadow-orange-500/25 transition-transform duration-300 group-hover:scale-105">
            <div className="w-full h-full bg-black/80 rounded-[14px] flex items-center justify-center backdrop-blur-md">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-amber-400 group-hover:rotate-12 transition-transform duration-300"
              >
                {/* Stylized geometric banana-lightning fusion */}
                <path
                  d="M17 3L6 18H15L13 29L26 13H17L21 3H17Z"
                  fill="url(#bananaLightningGrad)"
                  stroke="#FFA726"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <defs>
                  <linearGradient
                    id="bananaLightningGrad"
                    x1="6"
                    y1="3"
                    x2="26"
                    y2="29"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#FFE082" />
                    <stop offset="0.5" stopColor="#FF9800" />
                    <stop offset="1" stopColor="#F43F5E" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          <div className="flex flex-col">
            <span className="font-extrabold text-xl sm:text-2xl tracking-tight bg-gradient-to-r from-orange-400 via-amber-300 to-pink-500 bg-clip-text text-transparent drop-shadow-sm">
              Nano Banana
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-white/50 -mt-1 hidden sm:block">
              Cold Pressed Pure Tech
            </span>
          </div>
        </a>

        {/* Center navigation links */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-white/70">
          <a
            href="#experience"
            className="hover:text-white transition-colors duration-200"
          >
            Experience
          </a>
          <a
            href="#details"
            className="hover:text-white transition-colors duration-200"
          >
            Craft & Farm
          </a>
          <a
            href="#nutrition"
            className="hover:text-white transition-colors duration-200"
          >
            Nutrition
          </a>
          <a
            href="#buy-now"
            className="hover:text-white transition-colors duration-200"
          >
            Shop
          </a>
        </nav>

        {/* Action Button: Order Now */}
        <div className="flex items-center space-x-4">
          <button
            onClick={handleScrollToBuy}
            className="relative group overflow-hidden rounded-full p-[1px] transition-transform duration-300 active:scale-95 focus:outline-none"
          >
            {/* Glowing animated border */}
            <span className="absolute inset-0 bg-gradient-to-r from-orange-500 via-amber-400 to-pink-500 rounded-full animate-pulse-slow blur-[2px] opacity-75 group-hover:opacity-100 group-hover:blur-[6px] transition-all duration-300" />
            <span className="relative flex items-center space-x-2 px-5 py-2.5 rounded-full bg-black/90 text-white text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md group-hover:bg-black/60 transition-colors duration-300">
              <ShoppingBag className="w-4 h-4 text-orange-400 group-hover:rotate-6 transition-transform" />
              <span>Order Now</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-white/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
