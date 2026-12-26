"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { HERO_HIGHLIGHTS, MEDIA } from "@/data/principal";
import { MaskedText } from "@/components/MaskedText";
import { WovenPillButton } from "@/components/WovenPillButton";

const TICKER_INTERVAL_MS = 5000;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_HIGHLIGHTS.length);
    }, TICKER_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const activeItem = HERO_HIGHLIGHTS[activeIndex];

  return (
    <section className="adaptive-hero bg-[#F4F1EA] pt-[calc(var(--nav-h)+1.75rem)] md:pt-[calc(var(--nav-h)+2.75rem)] pb-14 md:pb-24 px-5 sm:px-6 md:px-14">
      <div className="mx-auto w-full max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left 6 Cols: Personal Academic Introduction */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F] mb-6">
            <span className="w-[6px] h-[6px] rounded-full bg-[#284599] inline-block" />
            <span>Faculty Portfolio · Pune, India</span>
          </div>

          <MaskedText
            as="h1"
            immediate
            duration={0.82}
            stagger={0.08}
            delayOffset={0.08}
            lines={["Dr. Rajeshwar", "Deshmukh"]}
            className="adaptive-hero-title font-light text-[clamp(2.5rem,5.4vw,4.85rem)] leading-[1.04] tracking-[-0.032em] text-[#181817]"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 text-[12px] sm:text-[13px] uppercase tracking-[0.12em] font-medium text-[#284599]"
          >
            Principal &amp; Professor of Mechanical Engineering · Ph.D., FIE,
            SMIEEE
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.38,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="adaptive-hero-bio mt-5 sm:mt-7 max-w-[540px] text-[15px] sm:text-[16px] md:text-[17px] leading-[1.65] sm:leading-[1.7] text-[#42413D]"
          >
            Over twenty-six years, I have taught thermal and manufacturing
            systems, mentored doctoral scholars, and guided an autonomous
            engineering campus in Pune. My work centers on pairing rigorous
            laboratory practice with responsive, student-first academic
            governance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="adaptive-hero-ctas mt-7 sm:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <WovenPillButton href="/journey" variant="solid">
              READ VISION
            </WovenPillButton>
            <WovenPillButton href="/cv" variant="dark">
              VIEW CV
            </WovenPillButton>
          </motion.div>

          {/* Compact Personal Quick Facts Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.62 }}
            className="adaptive-hero-stats mt-9 sm:mt-12 pt-6 sm:pt-7 border-t border-[#D6D2C7] w-full max-w-[520px] grid grid-cols-3 gap-4 sm:gap-6"
          >
            <div>
              <div className="font-editorial font-light text-2xl sm:text-3xl tracking-[-0.025em] text-[#181817]">
                14
              </div>
              <div className="mt-1 text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#7A776F]">
                Ph.D. Guided
              </div>
            </div>
            <div>
              <div className="font-editorial font-light text-2xl sm:text-3xl tracking-[-0.025em] text-[#181817]">
                68+
              </div>
              <div className="mt-1 text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#7A776F]">
                Publications
              </div>
            </div>
            <div>
              <div className="font-editorial font-light text-2xl sm:text-3xl tracking-[-0.025em] text-[#181817]">
                9
              </div>
              <div className="mt-1 text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#7A776F]">
                Patents
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right 6 Cols: Editorial Portrait + Highlight Card Tucked Below */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.85,
            delay: 0.18,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="lg:col-span-6 flex flex-col gap-4 w-full max-w-[560px] lg:ml-auto"
        >
          <div className="adaptive-hero-portrait relative aspect-[4/4.35] w-full rounded-2xl overflow-hidden border border-[#D6D2C7]/70 bg-[#EAE6DC]">
            <Image
              src={MEDIA.mentorPortrait}
              alt="Editorial portrait of Dr. Rajeshwar Deshmukh, Principal and Professor of Mechanical Engineering"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#181817]/45 to-transparent"
            />
            <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-white text-[11px] uppercase tracking-[0.14em] font-medium">
              <span>Shivajinagar Campus, Pune</span>
              <span className="opacity-85">Est. 1999</span>
            </div>
          </div>

          {/* Highlight Card Neatly Tucked Below Portrait (Face Never Covered) */}
          <div className="rounded-xl bg-[#EAE6DC] border border-[#D6D2C7] p-5 flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1 overflow-hidden min-h-[84px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{
                    duration: 0.38,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] font-medium text-[#7A776F]">
                    <span className="w-[5px] h-[5px] rounded-full bg-[#284599] inline-block" />
                    <span>{activeItem.tag}</span>
                    <span className="text-[#D6D2C7]">/</span>
                    <span>{activeItem.date}</span>
                  </div>
                  <Link
                    href={activeItem.href}
                    className="mt-2.5 block text-[14px] sm:text-[15px] leading-[1.45] font-normal text-[#181817] hover:text-[#284599] transition-colors group"
                  >
                    <span>{activeItem.title}</span>
                    <ArrowUpRight
                      className="inline-block w-3.5 h-3.5 ml-1.5 -mt-0.5 text-[#284599] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Vertical Dot Indicators */}
            <div
              className="flex flex-col items-center gap-2 pt-1 shrink-0"
              role="tablist"
              aria-label="Recent academic highlights"
            >
              {HERO_HIGHLIGHTS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show highlight: ${item.tag}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-2 h-2 bg-[#284599] scale-110"
                        : "w-1.5 h-1.5 bg-[#181817]/25 hover:bg-[#181817]/55"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
