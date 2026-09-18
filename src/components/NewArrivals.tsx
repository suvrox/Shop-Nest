"use client";

import React from "react";
import { NEW_ARRIVALS } from "@/data/products";
import { useStore } from "@/context/StoreContext";

export default function NewArrivals() {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6" id="new-arrivals">
      <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-blue-600 text-2xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              auto_awesome
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              New Arrivals
            </h2>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Explore the latest products from top brands just landed this week.
          </p>
        </div>
        <a
          className="text-blue-600 hover:text-blue-800 font-bold text-sm flex items-center gap-1 group"
          href="#new-arrivals"
        >
          <span>View All</span>
          <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
            arrow_forward
          </span>
        </a>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {NEW_ARRIVALS.map((product) => {
          const isWishlisted = isInWishlist(product.id);

          return (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-2.5 sm:p-3 flex flex-col justify-between hover:shadow-md transition-all duration-300 group relative"
            >
              <div>
                <div className="relative w-full aspect-square bg-slate-50/80 rounded-xl overflow-hidden mb-2.5 flex items-center justify-center p-2.5">
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Wishlist"
                    className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-white/90 backdrop-blur text-slate-400 hover:text-rose-500 flex items-center justify-center transition z-10 cursor-pointer shadow-xs"
                  >
                    <span
                      className={`material-symbols-outlined text-sm ${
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
                <div>
                  <span className="text-[10px] font-semibold text-slate-400 block uppercase">
                    {product.brand}
                  </span>
                  <h4 className="text-xs font-bold text-slate-800 line-clamp-2 leading-snug mt-0.5">
                    {product.name}
                  </h4>
                  <p className="text-sm font-black text-slate-900 mt-2">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              <div className="mt-2.5 pt-2 border-t border-slate-100">
                <button
                  onClick={() => addToCart(product)}
                  className="w-full py-1.5 bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-xs">shopping_cart</span>
                  <span>Add</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
