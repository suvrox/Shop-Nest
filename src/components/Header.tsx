"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";

export default function Header() {
  const { cartCount, cartTotal, wishlist, setIsCartOpen, searchQuery, setSearchQuery } = useStore();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dealsElem = document.getElementById("deals");
    if (dealsElem) {
      dealsElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 md:gap-8">
        {/* Brand Logo */}
        <Link className="flex items-center shrink-0 group py-1" href="/">
          <img
            src="/logos/shopnest-logo-transparent.png"
            alt="ShopNest - Shop More, Live Better"
            className="h-10 sm:h-12 md:h-13 w-auto object-contain group-hover:scale-105 transition-transform"
          />
        </Link>

        {/* Search Bar (Desktop) */}
        <div className="flex-1 max-w-2xl hidden sm:block">
          <form className="relative flex items-center" onSubmit={handleSearchSubmit}>
            <div className="absolute left-3.5 text-slate-400 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-xl">search</span>
            </div>
            <input
              className="w-full pl-11 pr-24 py-2.5 bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-sm text-slate-800 placeholder-slate-400 rounded-xl border border-transparent focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
              placeholder="Search for products, brands and more..."
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              className="absolute right-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-sm transition-all flex items-center gap-1 cursor-pointer"
              type="submit"
            >
              Search
            </button>
          </form>
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-3 md:gap-6 shrink-0">
          {/* Account / Sign In */}
          <button
            className="flex items-center gap-2 text-slate-700 hover:text-blue-600 transition-colors text-left"
            onClick={() => alert("Sign In modal / account settings")}
          >
            <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
              <span className="material-symbols-outlined text-xl">person</span>
            </div>
            <div className="hidden lg:block text-left">
              <span className="text-[11px] text-slate-400 block leading-tight">Welcome</span>
              <span className="text-xs font-bold text-slate-800 leading-none">Account / Sign In</span>
            </div>
          </button>

          {/* Wishlist */}
          <button
            className="flex items-center gap-2 text-slate-700 hover:text-rose-600 transition-colors relative"
            onClick={() => {
              const dealsElem = document.getElementById("deals");
              dealsElem?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition-colors">
              <span className="material-symbols-outlined text-xl">favorite</span>
            </div>
            <span className="hidden lg:inline text-xs font-bold text-slate-800">Wishlist</span>
            <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {wishlist.length}
            </span>
          </button>

          {/* Cart with Badge */}
          <button
            className="flex items-center gap-2 text-slate-700 hover:text-blue-600 transition-colors cursor-pointer group text-left"
            onClick={() => setIsCartOpen(true)}
          >
            <div className="relative w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-100 transition-colors">
              <span className="material-symbols-outlined text-xl">shopping_cart</span>
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                {cartCount}
              </span>
            </div>
            <div className="hidden lg:block text-left">
              <span className="text-[11px] text-slate-400 block leading-tight">Cart</span>
              <span className="text-xs font-bold text-slate-900 leading-none">
                ₹{cartTotal.toLocaleString("en-IN")}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Search Row */}
      <div className="px-4 pb-3 sm:hidden">
        <form className="relative flex items-center" onSubmit={handleSearchSubmit}>
          <span className="material-symbols-outlined absolute left-3 text-slate-400 text-lg">search</span>
          <input
            className="w-full pl-10 pr-4 py-2 bg-slate-100 text-sm rounded-lg border-none focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Search for products, brands and more..."
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
      </div>
    </header>
  );
}
