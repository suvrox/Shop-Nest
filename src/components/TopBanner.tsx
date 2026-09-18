import React from "react";

export default function TopBanner() {
  return (
    <section className="bg-[#0f172a] text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center space-x-6">
          <span className="flex items-center gap-1.5 text-slate-200 font-medium">
            <span
              className="material-symbols-outlined text-[16px] text-amber-400"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              local_shipping
            </span>
            <span>Free shipping on orders above ₹499</span>
          </span>
          <span className="hidden sm:flex items-center gap-1 hover:text-white transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-[15px]">sync_alt</span>
            Easy Returns
          </span>
          <span className="hidden md:flex items-center gap-1 hover:text-white transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-[15px]">verified_user</span>
            Secure Payments
          </span>
        </div>
        <div className="flex items-center space-x-5">
          <span className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-[15px]">support_agent</span>
            24/7 Support
          </span>
          <span className="border-l border-slate-700 h-3"></span>
          <a
            className="flex items-center gap-1 text-blue-400 hover:text-blue-300 font-medium transition-colors"
            href="#download-app"
          >
            <span className="material-symbols-outlined text-[15px]">smartphone</span>
            Download App
          </a>
        </div>
      </div>
    </section>
  );
}
