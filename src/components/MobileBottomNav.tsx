"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";

export default function MobileBottomNav() {
  const { cartCount, wishlist, setIsCartOpen, setSelectedCategory } = useStore();

  const handleHomeClick = () => {
    setSelectedCategory(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCategoriesClick = () => {
    const el = document.getElementById("categories");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleDealsClick = () => {
    const el = document.getElementById("deals");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-slate-200/90 py-1.5 px-3 flex items-center justify-around z-40 sm:hidden shadow-lg">
      {/* Home */}
      <button
        onClick={handleHomeClick}
        className="flex flex-col items-center gap-0.5 text-slate-600 hover:text-blue-600 transition p-1"
      >
        <span
          className="material-symbols-outlined text-xl text-blue-600"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          home
        </span>
        <span className="text-[10px] font-bold text-blue-600">Home</span>
      </button>

      {/* Categories */}
      <button
        onClick={handleCategoriesClick}
        className="flex flex-col items-center gap-0.5 text-slate-600 hover:text-blue-600 transition p-1"
      >
        <span className="material-symbols-outlined text-xl">grid_view</span>
        <span className="text-[10px] font-semibold text-slate-600">Categories</span>
      </button>

      {/* Deals */}
      <button
        onClick={handleDealsClick}
        className="flex flex-col items-center gap-0.5 text-slate-600 hover:text-amber-600 transition p-1"
      >
        <span
          className="material-symbols-outlined text-xl text-amber-500"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          local_fire_department
        </span>
        <span className="text-[10px] font-semibold text-slate-600">Deals</span>
      </button>

      {/* Wishlist */}
      <button
        onClick={handleDealsClick}
        className="flex flex-col items-center gap-0.5 text-slate-600 hover:text-rose-600 transition p-1 relative"
      >
        <span className="material-symbols-outlined text-xl">favorite</span>
        <span className="text-[10px] font-semibold text-slate-600">Wishlist</span>
        {wishlist.length > 0 && (
          <span className="absolute top-0 right-1.5 bg-rose-500 text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
            {wishlist.length}
          </span>
        )}
      </button>

      {/* Cart */}
      <button
        onClick={() => setIsCartOpen(true)}
        className="flex flex-col items-center gap-0.5 text-slate-600 hover:text-blue-600 transition p-1 relative"
      >
        <div className="relative">
          <span className="material-symbols-outlined text-xl text-blue-600">shopping_cart</span>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-blue-600 text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center shadow-xs">
              {cartCount}
            </span>
          )}
        </div>
        <span className="text-[10px] font-bold text-blue-600">Cart</span>
      </button>
    </div>
  );
}
