import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0b1329] text-slate-300 pt-14 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-slate-800/80">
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

            {/* Authentic Social Media Icons */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Connect With Us
              </span>
              <div className="flex items-center space-x-2.5">
                {/* Facebook */}
                <a
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-xl bg-slate-800/90 hover:bg-[#1877F2] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-sm"
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-xl bg-slate-800/90 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-sm"
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-xl bg-slate-800/90 hover:bg-[#FF0000] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-sm"
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>

                {/* X (formerly Twitter) */}
                <a
                  aria-label="X"
                  className="w-9 h-9 rounded-xl bg-slate-800/90 hover:bg-black text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-sm border border-slate-700/50"
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                {/* Pinterest */}
                <a
                  aria-label="Pinterest"
                  className="w-9 h-9 rounded-xl bg-slate-800/90 hover:bg-[#E60023] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-sm"
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a className="hover:text-blue-400 transition-colors" href="#">
                  About Us
                </a>
              </li>
              <li>
                <a className="hover:text-blue-400 transition-colors" href="#">
                  Contact Us
                </a>
              </li>
              <li>
                <a className="hover:text-blue-400 transition-colors" href="#">
                  Careers
                </a>
              </li>
              <li>
                <a className="hover:text-blue-400 transition-colors" href="#">
                  ShopNest Blog
                </a>
              </li>
              <li>
                <a className="hover:text-blue-400 transition-colors" href="#">
                  Press &amp; Media
                </a>
              </li>
              <li>
                <a className="hover:text-blue-400 transition-colors" href="#">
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
                <a className="hover:text-blue-400 transition-colors" href="#">
                  Track Your Order
                </a>
              </li>
              <li>
                <a className="hover:text-blue-400 transition-colors" href="#">
                  Returns &amp; Refunds
                </a>
              </li>
              <li>
                <a className="hover:text-blue-400 transition-colors" href="#">
                  Shipping &amp; Delivery Info
                </a>
              </li>
              <li>
                <a className="hover:text-blue-400 transition-colors" href="#">
                  Help Center &amp; FAQs
                </a>
              </li>
              <li>
                <a className="hover:text-blue-400 transition-colors" href="#">
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a className="hover:text-blue-400 transition-colors" href="#">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Download App & Authentic Payments */}
          <div className="space-y-5" id="download-app">
            {/* Authentic App Download Buttons */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2.5">
                Download Our App
              </h4>
              <div className="flex flex-col gap-2.5">
                {/* Google Play */}
                <a
                  className="flex items-center gap-3 bg-slate-850 hover:bg-slate-800 px-3.5 py-2.5 rounded-xl border border-slate-700/80 hover:border-slate-600 transition group shadow-sm"
                  href="#"
                >
                  <svg className="w-6 h-6 shrink-0" viewBox="0 0 512 512">
                    <path
                      fill="#4285F4"
                      d="M325.3 234.3L104.6 13l280.8 161.2-60.1 59.9.1.2z"
                    />
                    <path
                      fill="#34A853"
                      d="M47 36.3L47 475.7c0 14.2 8.1 26.5 20.3 32.8l258-258.1L47 36.3z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M405.5 174.2L325.3 254.4l60.1 59.9 80.2-46.1c16.3-9.4 26.4-26.7 26.4-45.5s-10.1-36.1-26.5-45.5v-3.1z"
                    />
                    <path
                      fill="#EA4335"
                      d="M325.3 274.5L104.6 495.7c4.6 2.6 9.9 4.3 15.5 4.3 6.3 0 12.4-1.9 17.5-5.2l247.9-142.4-60.2-77.9z"
                    />
                  </svg>
                  <div className="text-left leading-tight">
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-semibold">
                      GET IT ON
                    </span>
                    <span className="text-xs font-black text-white group-hover:text-blue-400 transition-colors">
                      Google Play
                    </span>
                  </div>
                </a>

                {/* App Store */}
                <a
                  className="flex items-center gap-3 bg-slate-850 hover:bg-slate-800 px-3.5 py-2.5 rounded-xl border border-slate-700/80 hover:border-slate-600 transition group shadow-sm"
                  href="#"
                >
                  <svg className="w-6 h-6 shrink-0 fill-white" viewBox="0 0 170 170">
                    <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.06-7.7-7.94-12.04-14.64-5.99-9.14-10.63-19.46-13.91-29.96-3.28-10.5-4.92-20.73-4.92-29.68 0-13.27 3.38-24.36 10.13-33.27 6.75-8.91 15.22-13.48 25.4-13.71 4.58 0 9.87 1.25 15.87 3.75 6 2.5 9.94 3.79 11.83 3.87 1.63 0 5.72-1.33 12.28-3.99 6.56-2.66 12.38-3.83 17.47-3.51 13.06.82 23.36 5.58 30.9 14.28-11.43 6.97-17.03 16.5-16.79 28.58.24 9.47 3.93 17.38 11.06 23.73 7.13 6.35 15.42 10.02 24.87 11.01-2.07 6.1-4.74 12.43-8 18.99zM119.22 33.68c0-7.3-2.61-14.15-7.83-20.55-5.22-6.4-11.53-10.68-18.93-12.83-.87 4.14-.98 8.16-.33 12.06.65 3.9 2.07 7.55 4.26 10.95 2.39 3.69 5.39 6.64 9 8.85 3.61 2.21 7.27 3.49 10.98 3.84.44-4.14.73-8.25.85-12.32z" />
                  </svg>
                  <div className="text-left leading-tight">
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-semibold">
                      Download on the
                    </span>
                    <span className="text-xs font-black text-white group-hover:text-blue-400 transition-colors">
                      App Store
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Authentic 100% Secure Payments Badges */}
            <div>
              <div className="flex items-center gap-1.5 mb-2.5">
                <span className="material-symbols-outlined text-emerald-400 text-sm">verified_user</span>
                <h5 className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                  100% Secure Payments
                </h5>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {/* VISA */}
                <div className="px-2.5 py-1.5 bg-white rounded-lg shadow-sm flex items-center justify-center h-7 hover:scale-105 transition-transform">
                  <span className="text-blue-900 font-black italic text-xs tracking-tighter">
                    VISA
                  </span>
                </div>

                {/* MasterCard */}
                <div className="px-2.5 py-1.5 bg-white rounded-lg shadow-sm flex items-center justify-center gap-0.5 h-7 hover:scale-105 transition-transform">
                  <div className="w-3.5 h-3.5 rounded-full bg-[#EB001B]"></div>
                  <div className="w-3.5 h-3.5 rounded-full bg-[#F79E1B] -ml-2 mix-blend-multiply opacity-95"></div>
                </div>

                {/* UPI */}
                <div className="px-2.5 py-1.5 bg-white rounded-lg shadow-sm flex items-center justify-center gap-1 h-7 hover:scale-105 transition-transform">
                  <span className="text-[10px] font-black tracking-tight text-slate-900">UPI</span>
                  <div className="flex flex-col gap-0.5">
                    <span className="w-2.5 h-1 bg-[#00B9F1] rounded-xs"></span>
                    <span className="w-2.5 h-1 bg-[#5F259F] rounded-xs"></span>
                  </div>
                </div>

                {/* Paytm */}
                <div className="px-2.5 py-1.5 bg-white rounded-lg shadow-sm flex items-center justify-center h-7 hover:scale-105 transition-transform">
                  <span className="text-[10px] font-black text-[#002970]">
                    Pay<span className="text-[#00BAF2]">tm</span>
                  </span>
                </div>

                {/* NetBanking */}
                <div className="px-2.5 py-1.5 bg-slate-800 rounded-lg border border-slate-700 shadow-sm flex items-center gap-1 h-7 hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-xs text-emerald-400">lock</span>
                  <span className="text-[10px] font-bold text-slate-200">NetBanking</span>
                </div>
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
