"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";

export default function ToastContainer() {
  const { toast } = useStore();

  if (!toast) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 transition-all transform ease-out duration-300 animate-bounce">
      <div
        className={`px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-xs font-semibold ${
          toast.type === "info"
            ? "bg-slate-900 text-white"
            : "bg-blue-600 text-white shadow-blue-600/30"
        }`}
      >
        <span className="material-symbols-outlined text-lg">
          {toast.type === "info" ? "info" : "check_circle"}
        </span>
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
