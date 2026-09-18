"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, cart, updateQuantity, removeFromCart, cartTotal, cartCount } =
    useStore();

  if (!isCartOpen) return null;

  const freeShippingThreshold = 499;
  const isFreeShipping = cartTotal >= freeShippingThreshold;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartTotal);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-600 text-2xl">shopping_cart</span>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">Your Cart ({cartCount})</h3>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          </div>

          {/* Free shipping banner */}
          <div className="bg-blue-50 px-5 py-3 border-b border-blue-100 text-xs">
            {isFreeShipping ? (
              <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                <span
                  className="material-symbols-outlined text-base"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </span>
                <span>You qualify for FREE Delivery!</span>
              </div>
            ) : (
              <div className="space-y-1">
                <p className="text-slate-700 font-medium">
                  Add <span className="font-bold text-blue-600">₹{remainingForFreeShipping}</span> more to get FREE Delivery
                </p>
                <div className="w-full bg-blue-200 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all"
                    style={{
                      width: `${Math.min(100, (cartTotal / freeShippingThreshold) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-12 text-slate-400 space-y-3">
                <span className="material-symbols-outlined text-5xl text-slate-300">
                  shopping_cart_off
                </span>
                <p className="text-sm font-semibold text-slate-600">Your cart is empty</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-5 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-md hover:bg-blue-700 transition"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cart.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-3.5 pb-4 border-b border-slate-100 items-start"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-18 h-18 object-contain rounded-xl border border-slate-200 shrink-0 bg-slate-50 p-1"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      {product.brand}
                    </span>
                    <h4 className="text-xs font-bold text-slate-800 truncate">{product.name}</h4>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-sm font-black text-slate-900">
                        ₹{(product.price * quantity).toLocaleString("en-IN")}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        (₹{product.price.toLocaleString("en-IN")} each)
                      </span>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center justify-between mt-2.5">
                      <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50">
                        <button
                          onClick={() => updateQuantity(product.id, -1)}
                          className="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-slate-200 rounded-l transition"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-slate-800">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.id, 1)}
                          className="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-slate-200 rounded-r transition"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="text-xs text-rose-500 hover:text-rose-700 font-medium flex items-center gap-0.5"
                      >
                        <span className="material-symbols-outlined text-sm">delete</span>
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
              <div className="space-y-1 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-800">
                    ₹{cartTotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span className={isFreeShipping ? "text-emerald-600 font-semibold" : "text-slate-800"}>
                    {isFreeShipping ? "FREE" : "₹49"}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-black text-slate-900">
                  <span>Total Amount</span>
                  <span className="text-blue-600">
                    ₹{(cartTotal + (isFreeShipping ? 0 : 49)).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <button
                onClick={() => alert("Proceeding to secure checkout with 100% encryption!")}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-600/25 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <span className="material-symbols-outlined text-base">lock</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
