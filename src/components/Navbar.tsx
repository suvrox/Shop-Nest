"use client";

import React, { useState, useRef, useEffect } from "react";
import { useStore } from "@/context/StoreContext";
import { CATEGORIES } from "@/data/products";

export default function Navbar() {
  const { selectedCategory, setSelectedCategory } = useStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItems = [
    { label: "Home", href: "#", category: null, isHome: true },
    { label: "Today's Deals", href: "#deals", category: null, hasFire: true },
    { label: "Mobiles", href: "#deals", category: "Mobiles" },
    { label: "Electronics", href: "#deals", category: "Electronics" },
    { label: "Fashion", href: "#deals", category: "Fashion" },
    { label: "Home & Living", href: "#deals", category: "Home & Living" },
    { label: "Beauty", href: "#new-arrivals", category: "Beauty" },
    { label: "Sports", href: "#deals", category: "Sports" },
    { label: "Toys & Kids", href: "#deals", category: "Toys & Kids" },
    { label: "Books", href: "#deals", category: "Books" },
  ];

  return (
    <nav className="bg-white border-b border-slate-200/90 text-xs font-semibold text-slate-700 shadow-xs relative z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between overflow-x-auto hide-scrollbar">
        <div className="flex items-center space-x-1.5 sm:space-x-2 py-2 shrink-0">
          {/* All Categories Button with ShopNest Brand Gradient */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-3.5 py-1.5 rounded-xl font-bold transition-all shadow-xs shadow-blue-500/20 hover:shadow-sm cursor-pointer group"
            >
              <span className="material-symbols-outlined text-base">grid_view</span>
              <span>All Categories</span>
              <span
                className={`material-symbols-outlined text-sm transition-transform duration-200 ${
                  isMenuOpen ? "rotate-180" : ""
                }`}
              >
                expand_more
              </span>
            </button>

            {/* Rich Mega Categories Dropdown */}
            {isMenuOpen && (
              <div className="absolute top-full left-0 mt-2 w-80 sm:w-96 bg-white border border-slate-200/90 rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Popular Departments
                    </span>
                  </div>
                  <span className="text-[11px] text-blue-600 font-semibold">12 Categories</span>
                </div>

                <div className="grid grid-cols-2 gap-1.5 max-h-80 overflow-y-auto pr-1">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.name);
                        setIsMenuOpen(false);
                        const el = document.getElementById("deals");
                        el?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="flex items-center gap-2.5 p-2 rounded-xl text-left hover:bg-blue-50/80 transition group text-slate-700 hover:text-blue-600 cursor-pointer"
                    >
                      <div
                        className={`w-7 h-7 rounded-lg ${cat.bg} ${cat.text} flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors`}
                      >
                        <span className="material-symbols-outlined text-sm">{cat.icon}</span>
                      </div>
                      <span className="text-xs font-medium truncate">{cat.name}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 bg-slate-50/70 -mx-4 -mb-4 p-3 rounded-b-2xl flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">Need recommendations?</span>
                  <a
                    href="#deals"
                    onClick={() => setIsMenuOpen(false)}
                    className="font-bold text-blue-600 hover:text-blue-700 flex items-center gap-0.5"
                  >
                    <span>View Today&apos;s Deals</span>
                    <span className="material-symbols-outlined text-xs">arrow_forward</span>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Nav Links with cohesive ShopNest styling */}
          {navItems.map((item, index) => {
            const isActive =
              (item.category === null && selectedCategory === null && item.label === "Home") ||
              (item.category !== null && selectedCategory === item.category);

            return (
              <a
                key={index}
                href={item.href}
                onClick={(e) => {
                  if (item.isHome) {
                    setSelectedCategory(null);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  } else if (item.category !== undefined) {
                    setSelectedCategory(item.category);
                  }
                }}
                className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? "text-blue-600 font-bold bg-blue-50 shadow-xs ring-1 ring-blue-200/70"
                    : "text-slate-600 hover:text-blue-600 hover:bg-slate-100/80"
                }`}
              >
                {item.isHome && (
                  <span
                    className="material-symbols-outlined text-[15px] text-blue-600"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    home
                  </span>
                )}
                {item.hasFire && (
                  <span
                    className="material-symbols-outlined text-amber-500 text-[15px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    local_fire_department
                  </span>
                )}
                <span>{item.label}</span>
              </a>
            );
          })}

          {/* More Categories Button */}
          <button
            onClick={() => {
              const el = document.getElementById("categories");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-3 py-1.5 text-slate-600 hover:text-blue-600 hover:bg-slate-100/80 rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
          >
            <span>More</span>
            <span className="material-symbols-outlined text-sm">expand_more</span>
          </button>
        </div>

        {/* Live Promotion Ticker */}
        <div className="hidden xl:flex items-center text-rose-600 font-bold gap-1 pl-4 shrink-0 bg-rose-50/70 py-1 px-3 rounded-full border border-rose-100">
          <span className="material-symbols-outlined text-sm animate-pulse">campaign</span>
          <span className="text-[11px] tracking-tight">Mega Monsoon Carnival Live!</span>
        </div>
      </div>
    </nav>
  );
}
