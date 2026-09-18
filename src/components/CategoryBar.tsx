"use client";

import React, { useRef } from "react";
import { CATEGORIES } from "@/data/products";
import { useStore } from "@/context/StoreContext";

export default function CategoryBar() {
  const { selectedCategory, setSelectedCategory } = useStore();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleCategoryClick = (catName: string) => {
    if (selectedCategory === catName) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(catName);
    }
    const dealsElem = document.getElementById("deals");
    dealsElem?.scrollIntoView({ behavior: "smooth" });
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -280 : 280;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5" id="categories">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-sm relative group/bar">
        {/* Header Row */}
        <div className="flex items-center justify-between mb-3.5 pb-2.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">category</span>
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                Explore Top Categories
              </h3>
              <p className="text-[11px] text-slate-500 font-medium">
                Browse by favorite department &amp; discover handpicked offers
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {selectedCategory && (
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-xs text-rose-600 hover:text-rose-700 font-bold bg-rose-50 hover:bg-rose-100 px-2.5 py-1 rounded-lg transition flex items-center gap-1 cursor-pointer"
              >
                <span>Clear: {selectedCategory}</span>
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            )}

            {/* Scroll buttons for desktop */}
            <div className="hidden sm:flex items-center space-x-1">
              <button
                onClick={() => scroll("left")}
                aria-label="Scroll left"
                className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-600 flex items-center justify-center transition cursor-pointer shadow-xs"
              >
                <span className="material-symbols-outlined text-base">chevron_left</span>
              </button>
              <button
                onClick={() => scroll("right")}
                aria-label="Scroll right"
                className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-600 flex items-center justify-center transition cursor-pointer shadow-xs"
              >
                <span className="material-symbols-outlined text-base">chevron_right</span>
              </button>
            </div>
          </div>
        </div>

        {/* Categories Horizontal Scroll Row */}
        <div
          ref={scrollContainerRef}
          className="flex items-center justify-between gap-3 sm:gap-4 overflow-x-auto hide-scrollbar scroll-smooth py-1"
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.name;

            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.name)}
                className="flex flex-col items-center gap-2 shrink-0 group min-w-[76px] cursor-pointer focus:outline-none"
              >
                {/* Icon Circle */}
                <div
                  className={`w-14 h-14 sm:w-15 sm:h-15 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-xs relative ${
                    isSelected
                      ? "bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25 scale-105 ring-2 ring-blue-500 ring-offset-2"
                      : `${cat.bg} ${cat.text} group-hover:scale-105 group-hover:shadow-md ${cat.hoverBg} group-hover:text-white`
                  }`}
                >
                  <span className="material-symbols-outlined text-2xl transition-transform group-hover:scale-110">
                    {cat.icon}
                  </span>
                  {isSelected && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
                  )}
                </div>

                {/* Name Label */}
                <span
                  className={`text-xs font-semibold text-center transition-colors leading-tight px-1 ${
                    isSelected
                      ? "text-blue-600 font-black"
                      : `text-slate-700 ${cat.hoverText}`
                  }`}
                >
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
