"use client";

import React from "react";
import { Printer } from "lucide-react";

export function CVPrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="adaptive-touch-btn print:hidden inline-flex items-center justify-center gap-2.5 rounded-full bg-[#284599] border border-[#284599] px-6 py-3 min-h-[44px] text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-white hover:bg-[#4D73C3] hover:border-[#4D73C3] transition-colors duration-300 cursor-pointer whitespace-nowrap"
    >
      <Printer className="w-4 h-4" strokeWidth={1.5} />
      <span>Print / Save as PDF</span>
    </button>
  );
}
