"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { HERO_HIGHLIGHTS, MEDIA } from "@/data/principal";
import { MaskedText } from "@/components/MaskedText";
import { WovenPillButton } from "@/components/WovenPillButton";

const TICKER_INTERVAL_MS = 5000;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_HIGHLIGHTS.length);
    }, TICKER_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const activeItem = HERO_HIGHLIGHTS[activeIndex];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="bg-[#F4F1EA] p-3 md:p-4 w-full"
    >
      <div className="relative min-h-[92vh] w-full rounded-2xl overflow-hidden flex flex-col justify-between p-7 sm:p-10 md:p-14 lg:p-16 text-white">
        {/* Background Media with Desktop Scroll Parallax */}
        <motion.div
          className="absolute inset-0 scale-[1.15] will-change-transform"
          style={isDesktop ? { y: bgY } : undefined}
        >
          <Image
            src={MEDIA.heroCampus}
            alt="Autonomous engineering campus courtyard and architectural facade"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Architectural Dark Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0E1014]/60 via-[#0E1014]/35 to-[#0E1014]/82"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0E1014]/55 via-transparent to-[#0E1014]/25"
        />

        {/* Top Spacer for Fixed Header + Subtle Academic Identifier */}
        <div className="relative z-10 pt-20 md:pt-24 flex items-center justify-between">
          <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-white/85">
            <span className="w-[6px] h-[6px] rounded-full bg-white inline-block" />
            <span>Principal &amp; Professor of Engineering · Pune</span>
          </div>
          <span className="hidden md:inline-block text-[11px] uppercase tracking-[0.14em] text-white/70 font-medium">
            Est. 1999 Tenure
          </span>
        </div>

        {/* Bottom Content Grid */}
        <div className="relative z-10 mt-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 lg:gap-12">
          {/* Bottom-Left: Masked H1, Bio & CTA */}
          <div className="max-w-[680px]">
            <MaskedText
              as="h1"
              immediate
              duration={0.85}
              stagger={0.09}
              delayOffset={0.12}
              lines={[
                "Shaping Together",
                "the Future of",
                "Engineering Leadership.",
              ]}
              className="font-light text-[clamp(2.45rem,5.2vw,4.75rem)] leading-[1.06] tracking-[-0.03em] text-white"
            />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-[520px] text-[15px] md:text-[16px] leading-[1.6] text-white/85 font-normal"
            >
              Dr. Rajeshwar Deshmukh leads an autonomous engineering institution
              anchored in outcome-based pedagogy, sponsored research ecosystems,
              and enduring industry-academia stewardship.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <WovenPillButton href="#vision" variant="solid">
                EXPLORE VISION
              </WovenPillButton>
            </motion.div>
          </div>

          {/* Bottom-Right: Auto-Cycling Frosted Announcement Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-full max-w-[380px] flex flex-col gap-3.5"
          >
            <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-xl p-5 flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1 overflow-hidden min-h-[112px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{
                      duration: 0.42,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] font-medium text-white/80">
                      <span className="w-[5px] h-[5px] rounded-full bg-[#4D73C3] inline-block" />
                      <span>{activeItem.tag}</span>
                      <span className="text-white/45">/</span>
                      <span>{activeItem.date}</span>
                    </div>
                    <a
                      href={activeItem.href}
                      className="mt-3 block text-[15px] leading-[1.42] font-normal text-white hover:text-white/85 transition-colors group"
                    >
                      <span>{activeItem.title}</span>
                      <ArrowUpRight
                        className="inline-block w-3.5 h-3.5 ml-1.5 -mt-0.5 opacity-75 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.5}
                      />
                    </a>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Vertical Dot Indicators */}
              <div
                className="flex flex-col items-center gap-2.5 pt-1 shrink-0"
                role="tablist"
                aria-label="Institutional highlights"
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
                          ? "w-2 h-2 bg-white scale-110"
                          : "w-1.5 h-1.5 bg-white/40 hover:bg-white/70"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <a
              href="#impact"
              className="self-start inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-[11px] uppercase tracking-[0.14em] font-medium text-white hover:bg-white/12 hover:border-white/75 transition-colors duration-300"
            >
              <span>VIEW ALL MILESTONES</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
