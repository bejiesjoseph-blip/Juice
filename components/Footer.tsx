"use client";

import React, { useState } from "react";
import { Mail, ArrowRight, Instagram, Twitter, Youtube, CheckCircle2, ShieldCheck, Heart } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="relative bg-gray-950 text-white/70 border-t border-white/10 pt-20 pb-12 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-orange-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          {/* Brand Column (2 cols) */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-pink-500 p-[1.5px] shadow-lg shadow-orange-500/20">
                <div className="w-full h-full bg-black/90 rounded-[10px] flex items-center justify-center">
                  <svg
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 text-amber-400"
                  >
                    <path
                      d="M17 3L6 18H15L13 29L26 13H17L21 3H17Z"
                      fill="url(#footerBananaGrad)"
                      stroke="#FFA726"
                      strokeWidth="1.5"
                    />
                    <defs>
                      <linearGradient
                        id="footerBananaGrad"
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
              <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-orange-400 via-amber-300 to-pink-500 bg-clip-text text-transparent">
                Nano Banana
              </span>
            </div>

            <p className="text-sm text-white/60 leading-relaxed max-w-sm">
              Pioneering hyper-fresh cold-crafted nutrition. 0% added water, 0% concentrate, 100% vital botanical intelligence. Powered by raw nature and advanced cold-chain technology.
            </p>

            <div className="flex items-center space-x-4 pt-2">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-orange-500/20 border border-white/10 hover:border-orange-500/40 flex items-center justify-center text-white/70 hover:text-white transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-orange-500/20 border border-white/10 hover:border-orange-500/40 flex items-center justify-center text-white/70 hover:text-white transition-all"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-orange-500/20 border border-white/10 hover:border-orange-500/40 flex items-center justify-center text-white/70 hover:text-white transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white tracking-wider uppercase">
              Flavors
            </h4>
            <ul className="space-y-2.5 text-sm text-white/60">
              <li>
                <a href="#experience" className="hover:text-amber-400 transition-colors">
                  Cream Mango
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-amber-400 transition-colors">
                  Dutch Chocolate
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-amber-400 transition-colors">
                  Ruby Pomegranate
                </a>
              </li>
              <li>
                <span className="text-white/40 italic flex items-center gap-1.5">
                  Avocado Matcha <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-white/10 text-amber-300">Soon</span>
                </span>
              </li>
              <li>
                <a href="#buy-now" className="hover:text-amber-400 transition-colors">
                  Subscription Bundles
                </a>
              </li>
            </ul>
          </div>

          {/* Support Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white tracking-wider uppercase">
              Support & Ethics
            </h4>
            <ul className="space-y-2.5 text-sm text-white/60">
              <li>
                <a href="#" className="hover:text-amber-400 transition-colors">
                  Cold-Chain Guarantee
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-400 transition-colors">
                  HPP Technology
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-400 transition-colors">
                  Partner Farms
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-400 transition-colors">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-400 transition-colors">
                  FAQ & Lab Testing
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white tracking-wider uppercase">
              Stay Hydrated
            </h4>
            <p className="text-xs text-white/60 leading-relaxed">
              Join the inner circle for seasonal harvest batches, private drops, and cold-chain lab updates.
            </p>

            {subscribed ? (
              <div className="flex items-center space-x-2 text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 rounded-xl px-3.5 py-2.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>You're on the priority harvest drop list!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-orange-500 transition-colors"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-orange-500 hover:bg-orange-400 flex items-center justify-center text-white transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex items-center space-x-1.5 text-[11px] text-white/40">
                  <ShieldCheck className="w-3.5 h-3.5 text-white/40" />
                  <span>No spam. Zero preservatives. Ever.</span>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 gap-4">
          <p>© {new Date().getFullYear()} Nano Banana Inc. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-white/70 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white/70 transition-colors">
              Terms of Freshness
            </a>
            <a href="#" className="hover:text-white/70 transition-colors">
              Cookie Preferences
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
