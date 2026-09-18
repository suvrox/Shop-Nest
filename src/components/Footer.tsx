import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link className="inline-block group" href="/">
              <img
                src="/logos/shopnest-logo-darkbg.png"
                alt="ShopNest - Shop More, Live Better"
                className="h-10 sm:h-12 w-auto object-contain group-hover:opacity-90 transition-opacity"
              />
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              ShopNest is India&apos;s premier online shopping destination, bringing you genuine
              products across fashion, electronics, home decor, beauty, and daily groceries at
              unbeatable value with express doorstep delivery.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                aria-label="Facebook"
                className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-blue-600 hover:text-white flex items-center justify-center text-slate-400 transition"
                href="#facebook"
              >
                <span className="material-symbols-outlined text-base">thumb_up</span>
              </a>
              <a
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-rose-600 hover:text-white flex items-center justify-center text-slate-400 transition"
                href="#instagram"
              >
                <span className="material-symbols-outlined text-base">photo_camera</span>
              </a>
              <a
                aria-label="YouTube"
                className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-red-600 hover:text-white flex items-center justify-center text-slate-400 transition"
                href="#youtube"
              >
                <span className="material-symbols-outlined text-base">smart_display</span>
              </a>
              <a
                aria-label="Twitter"
                className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-sky-500 hover:text-white flex items-center justify-center text-slate-400 transition"
                href="#twitter"
              >
                <span className="material-symbols-outlined text-base">tag</span>
              </a>
              <a
                aria-label="Pinterest"
                className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-red-500 hover:text-white flex items-center justify-center text-slate-400 transition"
                href="#pinterest"
              >
                <span className="material-symbols-outlined text-base">push_pin</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  About Us
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Contact Us
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Careers
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  ShopNest Blog
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Press &amp; Media
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Sell on ShopNest
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Customer Service
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Track Your Order
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Returns &amp; Refunds
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Shipping &amp; Delivery Info
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Help Center &amp; FAQs
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Download App & Payment */}
          <div className="space-y-4" id="download-app">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2.5">
                Download Our App
              </h4>
              <div className="flex flex-col gap-2">
                <a
                  className="flex items-center gap-2.5 bg-slate-800 hover:bg-slate-700 px-3 py-2 rounded-xl border border-slate-700 transition"
                  href="#"
                >
                  <span className="material-symbols-outlined text-emerald-400 text-xl">
                    play_arrow
                  </span>
                  <div className="text-left">
                    <span className="text-[9px] text-slate-400 uppercase leading-none block">
                      Get it on
                    </span>
                    <span className="text-xs font-bold text-white leading-tight">Google Play</span>
                  </div>
                </a>
                <a
                  className="flex items-center gap-2.5 bg-slate-800 hover:bg-slate-700 px-3 py-2 rounded-xl border border-slate-700 transition"
                  href="#"
                >
                  <span className="material-symbols-outlined text-slate-200 text-xl">
                    phone_iphone
                  </span>
                  <div className="text-left">
                    <span className="text-[9px] text-slate-400 uppercase leading-none block">
                      Download on the
                    </span>
                    <span className="text-xs font-bold text-white leading-tight">App Store</span>
                  </div>
                </a>
              </div>
            </div>

            <div>
              <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                100% Secure Payments
              </h5>
              <div className="flex items-center gap-2 flex-wrap text-slate-400">
                <span className="px-2 py-1 bg-slate-800 rounded border border-slate-700 text-[10px] font-bold text-white">
                  VISA
                </span>
                <span className="px-2 py-1 bg-slate-800 rounded border border-slate-700 text-[10px] font-bold text-white">
                  Mastercard
                </span>
                <span className="px-2 py-1 bg-slate-800 rounded border border-slate-700 text-[10px] font-bold text-white">
                  UPI
                </span>
                <span className="px-2 py-1 bg-slate-800 rounded border border-slate-700 text-[10px] font-bold text-white">
                  Paytm
                </span>
                <span className="px-2 py-1 bg-slate-800 rounded border border-slate-700 text-[10px] font-bold text-white">
                  NetBanking
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2024 ShopNest Technologies India Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">language</span>
              India | English
            </span>
            <span>•</span>
            <a className="hover:text-slate-400" href="#">
              Privacy
            </a>
            <span>•</span>
            <a className="hover:text-slate-400" href="#">
              Terms
            </a>
            <span>•</span>
            <a className="hover:text-slate-400" href="#">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
