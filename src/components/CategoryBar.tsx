"use client";

import React from "react";
import { CATEGORIES } from "@/data/products";
import { useStore } from "@/context/StoreContext";

export default function CategoryBar() {
  const { selectedCategory, setSelectedCategory } = useStore();

  const handleCategoryClick = (catName: string) => {
    if (selectedCategory === catName) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(catName);
    }
    const dealsElem = document.getElementById("deals");
    dealsElem?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4" id="categories">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs relative">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
            Explore Top Categories
          </h3>
          <span className="text-xs text-slate-400 font-medium hidden sm:inline">
            Browse by favorite department
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 overflow-x-auto hide-scrollbar scroll-smooth py-1">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.name;

            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.name)}
                className="flex flex-col items-center gap-2 shrink-0 group min-w-[70px] cursor-pointer"
              >
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-xs group-hover:shadow-md ${
                    isSelected
                      ? "bg-blue-600 text-white ring-2 ring-blue-400 ring-offset-2 scale-105"
                      : `${cat.bg} ${cat.text} ${cat.hoverBg} group-hover:text-white`
                  }`}
                >
                  <span className="material-symbols-outlined text-2xl">{cat.icon}</span>
                </div>
                <span
                  className={`text-xs font-semibold text-center transition-colors ${
                    isSelected ? "text-blue-600 font-bold" : `text-slate-700 ${cat.hoverText}`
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
