"use client";

import React, { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white p-5 sm:p-8 md:p-12 relative overflow-hidden shadow-xl shadow-blue-600/20">
        {/* Background decorative circle shapes */}
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
        <div className="absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-indigo-400/20 blur-2xl pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Left Text & Gift Illustration */}
          <div className="lg:col-span-7 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
            <div className="w-20 h-20 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center shrink-0 shadow-inner">
              <span
                className="material-symbols-outlined text-4xl text-amber-300"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                featured_seasonal_and_gifts
              </span>
            </div>
            <div className="space-y-2">
              <span className="inline-block px-3 py-0.5 rounded-full bg-blue-500/40 text-blue-100 text-xs font-bold tracking-wider uppercase">
                Member Benefits
              </span>
              <h3 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                Get Exclusive Offers &amp; Updates
              </h3>
              <p className="text-blue-100 text-sm sm:text-base max-w-lg leading-relaxed">
                Subscribe to our newsletter and never miss a flash deal, coupon drop, or seasonal
                sale! Get ₹200 off your first order.
              </p>
            </div>
          </div>

          {/* Right Email Form */}
          <div className="lg:col-span-5 w-full">
            {subscribed ? (
              <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-4 text-center">
                <span
                  className="material-symbols-outlined text-3xl text-emerald-300 mb-1"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </span>
                <p className="text-sm font-bold text-white">Thank you for subscribing!</p>
                <p className="text-xs text-blue-100 mt-0.5">Use coupon code WELCOME200 on checkout.</p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-center gap-2 bg-white/10 p-2 rounded-2xl backdrop-blur-md border border-white/20"
              >
                <div className="relative w-full">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-blue-200 text-lg">
                    mail
                  </span>
                  <input
                    className="w-full pl-10 pr-4 py-3 bg-transparent text-white placeholder-blue-200/80 text-sm focus:outline-none border-none ring-0 focus:ring-0"
                    placeholder="Enter your email address..."
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <button
                  className="w-full sm:w-auto px-6 py-3 bg-white text-blue-700 hover:bg-blue-50 active:bg-blue-100 text-sm font-black rounded-xl shadow-md transition-all shrink-0 cursor-pointer"
                  type="submit"
                >
                  Subscribe
                </button>
              </form>
            )}
            <p className="text-[11px] text-blue-200 mt-2 text-center sm:text-left">
              No spam ever. Unsubscribe anytime with a single click.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
