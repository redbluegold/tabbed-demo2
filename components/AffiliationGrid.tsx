"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { AFFILIATIONS } from "@/data/principal";
import { MaskedText } from "@/components/MaskedText";

export function AffiliationGrid() {
  const [activeTapId, setActiveTapId] = useState<string | null>(null);

  return (
    <section
      id="affiliations"
      className="bg-[#F4F1EA] py-28 md:py-36 px-6 md:px-14"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F] mb-6">
            <span className="w-[6px] h-[6px] rounded-full bg-[#284599] inline-block" />
            <span>Governance &amp; Advisory</span>
          </div>

          <MaskedText
            as="h2"
            lines={["Academic Councils &", "Institutional Affiliations."]}
            className="font-light text-[clamp(2rem,3.9vw,3.3rem)] leading-[1.09] tracking-[-0.028em] text-[#181817]"
          />
          <p className="mt-5 text-[14px] md:text-[15px] text-[#7A776F]">
            Hover or tap any council mark to inspect committee role and tenure.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 border-t border-l border-[#D6D2C7] mt-14">
          {AFFILIATIONS.map((item) => {
            const isTapped = activeTapId === item.id;
            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() =>
                  setActiveTapId((prev) => (prev === item.id ? null : item.id))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveTapId((prev) => (prev === item.id ? null : item.id));
                  }
                }}
                aria-label={`${item.fullName}: ${item.role}, ${item.tenure}`}
                className="min-h-[136px] aspect-[16/10] border-r border-b border-[#D6D2C7] relative overflow-hidden group cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#284599]"
              >
                {/* Default Monochrome Wordmark */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-opacity duration-300 group-hover:opacity-0">
                  <span className="font-editorial font-medium text-[clamp(1.25rem,2.3vw,1.9rem)] tracking-[0.06em] text-[#181817]/85">
                    {item.acronym}
                  </span>
                  {item.sublabel && (
                    <span className="mt-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#7A776F]">
                      {item.sublabel}
                    </span>
                  )}
                </div>

                {/* Inset Cobalt Hover / Tap Card */}
                <motion.div
                  initial={false}
                  className={`absolute inset-2 rounded-xl bg-[#284599] text-white p-4 sm:p-6 flex flex-col justify-between transition-all duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isTapped
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-white/75">
                    <span>{item.acronym}</span>
                    <span>{item.tenure}</span>
                  </div>

                  <div>
                    <div className="font-editorial font-light text-[14px] sm:text-[16px] md:text-[17px] leading-[1.3] text-white">
                      {item.role}
                    </div>
                    <div className="mt-1.5 hidden sm:block text-[11px] text-white/70 truncate">
                      {item.fullName}
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
