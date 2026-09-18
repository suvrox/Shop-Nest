import React from "react";

export default function PromoBanners() {
  const banners = [
    {
      badge: "Big Fashion Sale",
      badgeColor: "text-rose-600",
      title: "Min. 50% Off",
      desc: "Top brands. Latest styles. Limited time only.",
      buttonText: "Shop Now",
      btnColor: "text-rose-700 hover:text-rose-800",
      bgGradient: "from-rose-100 via-pink-50 to-orange-100",
      borderColor: "border-rose-200/70",
      image: "/images/banner-fashion.jpg",
      alt: "Stylish young woman carrying pastel shopping bags",
    },
    {
      badge: "Upgrade Your Home",
      badgeColor: "text-amber-700",
      title: "Up to 60% Off",
      desc: "Best deals on furniture, decor & appliances.",
      buttonText: "Shop Now",
      btnColor: "text-amber-800 hover:text-amber-900",
      bgGradient: "from-amber-50 via-yellow-50 to-emerald-50",
      borderColor: "border-amber-200/70",
      image: "/images/banner-home.jpg",
      alt: "Scandinavian modern cozy living room with neutral linen sofa",
    },
    {
      badge: "Top Electronics",
      badgeColor: "text-blue-700",
      title: "Up to 45% Off",
      desc: "Smart gadgets for a smarter, connected you.",
      buttonText: "Shop Now",
      btnColor: "text-blue-800 hover:text-blue-900",
      bgGradient: "from-blue-100 via-sky-50 to-indigo-100",
      borderColor: "border-blue-200/70",
      image: "/images/banner-electronics.jpg",
      alt: "Matte dark blue high-fidelity wireless headphones and smartwatch",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5">
        {banners.map((b, idx) => (
          <div
            key={idx}
            className={`relative rounded-2xl overflow-hidden bg-gradient-to-br ${b.bgGradient} p-5 sm:p-6 border ${b.borderColor} shadow-sm flex flex-col justify-between group min-h-[190px] sm:min-h-[220px]`}
          >
            <div className="z-10 max-w-[62%] sm:max-w-[65%] space-y-1">
              <span className={`text-[11px] sm:text-xs font-extrabold uppercase tracking-wide ${b.badgeColor}`}>
                {b.badge}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">{b.title}</h3>
              <p className="text-[11px] sm:text-xs text-slate-600 font-medium pt-0.5 sm:pt-1 leading-snug">{b.desc}</p>
            </div>

            <div className="z-10 pt-3 sm:pt-4">
              <a
                className={`inline-flex items-center gap-1.5 text-xs font-bold bg-white/90 hover:bg-white px-3.5 py-2 rounded-lg shadow-xs transition ${b.btnColor}`}
                href="#deals"
              >
                <span>{b.buttonText}</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>

            <div className="absolute right-0 bottom-0 top-0 w-[42%] overflow-hidden">
              <img
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                src={b.image}
                alt={b.alt}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
