"use client";

import React, { useState, useEffect } from "react";

export default function HeroSection() {
  const [slide, setSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = [
    {
      tag: "MEGA SAVINGS FESTIVAL",
      titleStart: "Big Savings, ",
      titleHighlight: "Bigger Happiness",
      subtitle: "Upgrade Your Everyday Life",
      desc: "Discover top brands, latest trends and unbeatable deals all in one place with express doorstep delivery.",
      spotlightTag: "Spotlight Brand Deal",
      spotlightTitle: "Latest Smartphones",
      spotlightDiscount: "Up to 40% Off",
      spotlightImage: "/images/hero-smartphones.jpg",
      spotlightSub: "Next-Gen Flagships",
      spotlightPrice: "Starting at ₹14,999",
    },
    {
      tag: "FLAGSHIP MONSOON CARNIVAL",
      titleStart: "Premium Audio & ",
      titleHighlight: "Smart Gadgets",
      subtitle: "Experience Immersive Sound",
      desc: "Save up to 50% on top wireless headphones, noise-canceling earbuds, and wearable smart tech.",
      spotlightTag: "Trending Gadget Deal",
      spotlightTitle: "Pro Wireless Audio",
      spotlightDiscount: "Min. 45% Off",
      spotlightImage: "/images/banner-electronics.jpg",
      spotlightSub: "Noise Cancellation",
      spotlightPrice: "Starting at ₹1,799",
    },
  ];

  const current = slides[slide];

  const nextSlide = () => setSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setSlide((prev) => (prev - 1 + slides.length) % slides.length);

  // Auto-slide every 5 seconds unless hovered
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2.5 pb-3">
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-r from-sky-100 via-blue-50 to-indigo-100 border border-blue-200/60 shadow-md shadow-blue-500/5 transition-all"
      >
        {/* Slider Arrows */}
        <button
          aria-label="Previous Slide"
          onClick={prevSlide}
          className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 backdrop-blur shadow-md hover:bg-white text-slate-700 flex items-center justify-center transition-all z-20 hover:scale-105 cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">chevron_left</span>
        </button>
        <button
          aria-label="Next Slide"
          onClick={nextSlide}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 backdrop-blur shadow-md hover:bg-white text-slate-700 flex items-center justify-center transition-all z-20 hover:scale-105 cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">chevron_right</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-center p-4 sm:p-6 md:p-8 gap-5 lg:gap-6">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-3">
            <div className="inline-flex items-center gap-1.5 bg-blue-600/10 text-blue-700 px-3 py-0.5 rounded-full text-[11px] font-bold tracking-wide w-fit">
              <span
                className="material-symbols-outlined text-xs"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                bolt
              </span>
              <span>{current.tag}</span>
            </div>

            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-[1.15]">
                {current.titleStart}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  {current.titleHighlight}
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-700 font-semibold pt-0.5">
                {current.subtitle}
              </p>
              <p className="text-xs sm:text-[13px] text-slate-600 max-w-lg leading-relaxed pt-0.5">
                {current.desc}
              </p>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-500/20 transition-all transform hover:-translate-y-0.5 flex items-center gap-1.5"
                href="#deals"
              >
                <span>Shop Now</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
              <a
                className="px-5 py-2.5 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold rounded-xl border border-slate-300 shadow-2xs transition-all"
                href="#deals"
              >
                Explore Deals
              </a>
            </div>

            {/* Badges below Hero text */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2.5 border-t border-blue-200/50">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-700">
                <span
                  className="material-symbols-outlined text-blue-600 text-base"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  verified
                </span>
                <span>100% Original</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-700">
                <span
                  className="material-symbols-outlined text-blue-600 text-base"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  lock
                </span>
                <span>Secure Payments</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-700">
                <span
                  className="material-symbols-outlined text-blue-600 text-base"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  autorenew
                </span>
                <span>Easy Returns</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-700">
                <span
                  className="material-symbols-outlined text-blue-600 text-base"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  local_shipping
                </span>
                <span>Fast Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Hero Card: Spotlight Deal */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="w-full max-w-sm bg-white/85 backdrop-blur-md rounded-2xl p-4 border border-white/90 shadow-lg relative overflow-hidden group">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-[10px] font-bold tracking-wider text-blue-600 uppercase">
                    {current.spotlightTag}
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                    {current.spotlightTitle}
                  </h3>
                </div>
                <span className="bg-rose-500 text-white text-[11px] font-extrabold px-2 py-0.5 rounded-full shadow-2xs">
                  {current.spotlightDiscount}
                </span>
              </div>

              {/* Product Showcase Image */}
              <div className="relative h-40 sm:h-44 w-full overflow-hidden rounded-xl bg-gradient-to-b from-slate-100 to-slate-200 flex items-center justify-center my-2">
                <img
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  src={current.spotlightImage}
                  alt={current.spotlightTitle}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
                <div className="absolute bottom-2.5 left-2.5 text-white">
                  <span className="text-[11px] font-semibold drop-shadow">{current.spotlightSub}</span>
                  <p className="text-xs sm:text-sm font-bold drop-shadow">{current.spotlightPrice}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <div className="flex items-center space-x-1.5">
                  <button
                    aria-label="Slide 1"
                    onClick={() => setSlide(0)}
                    className={`h-2 rounded-full cursor-pointer transition-all ${
                      slide === 0 ? "w-5 bg-blue-600" : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                  <button
                    aria-label="Slide 2"
                    onClick={() => setSlide(1)}
                    className={`h-2 rounded-full cursor-pointer transition-all ${
                      slide === 1 ? "w-5 bg-blue-600" : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                </div>
                <a
                  className="text-blue-600 font-bold text-xs hover:text-blue-700 flex items-center gap-1 group-hover:underline"
                  href="#deals"
                >
                  <span>Shop Now</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
