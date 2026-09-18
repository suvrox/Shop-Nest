"use client";

import React from "react";
import { BEST_DEALS } from "@/data/products";
import { useStore } from "@/context/StoreContext";

export default function DealsSection() {
  const { addToCart, toggleWishlist, isInWishlist, searchQuery, selectedCategory } = useStore();

  const filteredDeals = BEST_DEALS.filter((product) => {
    const matchesSearch =
      searchQuery === "" ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      !selectedCategory ||
      product.category.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6" id="deals">
      <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-rose-500 text-2xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              local_fire_department
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Today&apos;s Best Deals
            </h2>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Grab the best offers before they&apos;re gone! Handpicked daily discounts.
          </p>
        </div>
        <a
          className="text-blue-600 hover:text-blue-800 font-bold text-sm flex items-center gap-1 group"
          href="#deals"
        >
          <span>View All Deals</span>
          <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
            arrow_forward
          </span>
        </a>
      </div>

      {filteredDeals.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 sm:p-10 text-center border border-slate-200">
          <span className="material-symbols-outlined text-4xl text-slate-400 mb-2">search_off</span>
          <p className="text-slate-600 font-medium">No deals match your search criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4">
          {filteredDeals.map((product) => {
            const isWishlisted = isInWishlist(product.id);

            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-slate-200/80 p-2.5 sm:p-3.5 flex flex-col justify-between hover:shadow-lg transition-all duration-300 group"
              >
                <div>
                  <div className="relative w-full aspect-square bg-slate-50/80 rounded-xl overflow-hidden mb-2.5 sm:mb-3 flex items-center justify-center p-2.5">
                    {product.discountPercent && (
                      <span className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 bg-emerald-600 text-white text-[9px] sm:text-[10px] font-extrabold px-1.5 sm:px-2 py-0.5 rounded-md z-10">
                        {product.discountPercent}% OFF
                      </span>
                    )}
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      aria-label="Wishlist"
                      className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/90 backdrop-blur text-slate-400 hover:text-rose-500 flex items-center justify-center transition z-10 cursor-pointer shadow-xs"
                    >
                      <span
                        className={`material-symbols-outlined text-sm sm:text-base ${
                          isWishlisted ? "text-rose-500" : ""
                        }`}
                        style={{
                          fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0",
                        }}
                      >
                        favorite
                      </span>
                    </button>
                    <img
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-xs"
                      src={product.image}
                      alt={product.altText}
                    />
                  </div>

                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-400 block uppercase">
                    {product.brand}
                  </span>
                  <h4 className="text-[11px] sm:text-xs font-bold text-slate-800 line-clamp-2 mt-0.5 leading-snug">
                    {product.name}
                  </h4>

                  <div className="flex items-center gap-1 sm:gap-1.5 mt-1.5 sm:mt-2">
                    <div className="flex items-center bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded text-[10px] sm:text-[11px] font-bold">
                      <span>{product.rating}</span>
                      <span
                        className="material-symbols-outlined text-[10px] sm:text-[12px] ml-0.5"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    </div>
                    <span className="text-[10px] sm:text-[11px] text-slate-400">({product.reviewsCount})</span>
                  </div>
                </div>

                <div className="mt-2.5 sm:mt-3 pt-2 sm:pt-3 border-t border-slate-100">
                  <div className="flex items-baseline gap-1.5 sm:gap-2 mb-2 sm:mb-2.5 flex-wrap">
                    <span className="text-sm sm:text-base font-black text-slate-900">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-[11px] sm:text-xs text-slate-400 line-through">
                      ₹{product.originalPrice.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full py-1.5 sm:py-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-[11px] sm:text-xs font-bold rounded-lg shadow-xs transition flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-xs sm:text-sm">shopping_cart</span>
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
