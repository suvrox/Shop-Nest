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
      setTimeout(() => {
        const dealsElem = document.getElementById("deals");
        dealsElem?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    }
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
                className="text-xs text-rose-600 hover:text-rose-700 font-bold bg-rose-50 hover:bg-rose-100 border border-rose-200/70 px-3 py-1 rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <span>Active: <span className="text-slate-900">{selectedCategory}</span></span>
                <span className="material-symbols-outlined text-sm text-rose-500">close</span>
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
        <div className="relative flex items-center">
          {/* Scroll Left Button */}
          <button
            onClick={() => scroll("left")}
            aria-label="Scroll left"
            className="hidden sm:flex absolute -left-2 z-10 w-8 h-8 rounded-full bg-white border border-slate-200 shadow-md hover:shadow-lg text-slate-700 hover:text-blue-600 items-center justify-center transition-all cursor-pointer hover:scale-105"
          >
            <span className="material-symbols-outlined text-base font-bold">chevron_left</span>
          </button>

          <div
            ref={scrollContainerRef}
            className="flex items-center justify-between gap-3 sm:gap-4.5 overflow-x-auto hide-scrollbar scroll-smooth py-1 w-full px-1"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.name;

              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.name)}
                  className="flex flex-col items-center gap-2 shrink-0 group min-w-[72px] sm:min-w-[76px] cursor-pointer focus:outline-none"
                >
                  {/* Real Product Image Circle Pod */}
                  <div
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-300 relative ${
                      isSelected
                        ? "ring-3 ring-blue-600 ring-offset-2 scale-105 shadow-md shadow-blue-500/25"
                        : "group-hover:scale-105 group-hover:shadow-md"
                    }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105 select-none"
                      draggable={false}
                    />
                    {isSelected && (
                      <span className="absolute top-0 right-0 w-4 h-4 bg-blue-600 border-2 border-white rounded-full flex items-center justify-center text-white shadow-xs">
                        <span className="material-symbols-outlined text-[10px] font-bold">check</span>
                      </span>
                    )}
                  </div>

                  {/* Category Name Label */}
                  <span
                    className={`text-xs font-semibold text-center transition-colors leading-tight px-0.5 ${
                      isSelected
                        ? "text-blue-600 font-bold"
                        : "text-slate-800 group-hover:text-blue-600"
                    }`}
                  >
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Scroll Right Button matching user screenshot */}
          <button
            onClick={() => scroll("right")}
            aria-label="Scroll right"
            className="hidden sm:flex shrink-0 w-8 h-8 rounded-full bg-white border border-slate-200/90 shadow-md hover:shadow-lg text-slate-700 hover:text-blue-600 items-center justify-center transition-all cursor-pointer hover:scale-105 ml-2"
          >
            <span className="material-symbols-outlined text-base font-bold">chevron_right</span>
          </button>
        </div>
      </div>
    </section>
  );
}
