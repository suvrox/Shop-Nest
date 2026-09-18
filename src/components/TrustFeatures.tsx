import React from "react";

export default function TrustFeatures() {
  const features = [
    {
      icon: "local_shipping",
      title: "Free Shipping",
      desc: "On all orders above ₹499",
      bg: "bg-blue-50",
      text: "text-blue-600",
    },
    {
      icon: "published_with_changes",
      title: "Easy Returns",
      desc: "Hassle-free 10 day returns",
      bg: "bg-indigo-50",
      text: "text-indigo-600",
    },
    {
      icon: "verified_user",
      title: "Secure Payments",
      desc: "100% safe & encrypted",
      bg: "bg-emerald-50",
      text: "text-emerald-600",
    },
    {
      icon: "support_agent",
      title: "24/7 Support",
      desc: "We're always here to help",
      bg: "bg-amber-50",
      text: "text-amber-600",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((f, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex items-center gap-4 hover:border-blue-300 transition-all hover:shadow-sm"
          >
            <div
              className={`w-12 h-12 rounded-2xl ${f.bg} ${f.text} flex items-center justify-center shrink-0`}
            >
              <span
                className="material-symbols-outlined text-2xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                {f.icon}
              </span>
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">{f.title}</h4>
              <p className="text-xs text-slate-500 mt-0.5">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
