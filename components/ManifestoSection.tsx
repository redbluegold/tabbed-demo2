"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MANIFESTO_PHRASES } from "@/data/principal";

const SWAP_INTERVAL_MS = 3800;

export function ManifestoSection() {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % MANIFESTO_PHRASES.length);
    }, SWAP_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="vision"
      className="adaptive-manifesto bg-[#F4F1EA] pt-10 pb-20 md:pt-14 md:pb-28 px-5 sm:px-6 md:px-10"
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F] mb-9">
          <span className="w-[6px] h-[6px] rounded-full bg-[#284599] inline-block" />
          <span>Academic Vision</span>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial font-light text-[clamp(2rem,4.3vw,3.5rem)] leading-[1.14] tracking-[-0.028em] text-[#181817]"
        >
          <span>Building an </span>
          <span className="relative inline-block overflow-hidden align-bottom px-1 -mb-[0.1em] pb-[0.1em]">
            <AnimatePresence mode="wait">
              <motion.span
                key={MANIFESTO_PHRASES[phraseIndex]}
                initial={{ y: "100%", opacity: 0.9 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0.9 }}
                transition={{
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block text-[#284599] will-change-transform"
              >
                {MANIFESTO_PHRASES[phraseIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
          <span>
            {" "}
            on a mission to prepare ethical engineers for tomorrow&apos;s grand
            challenges.
          </span>
        </motion.p>

        <div className="mt-12 flex items-center justify-center gap-2">
          {MANIFESTO_PHRASES.map((phrase, idx) => (
            <button
              key={phrase}
              type="button"
              aria-label={`Highlight vision phrase: ${phrase}`}
              onClick={() => setPhraseIndex(idx)}
              className={`h-[3px] rounded-full transition-all duration-500 cursor-pointer ${
                idx === phraseIndex
                  ? "w-10 bg-[#284599]"
                  : "w-4 bg-[#D6D2C7] hover:bg-[#7A776F]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
