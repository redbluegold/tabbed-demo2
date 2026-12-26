"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { MEDIA } from "@/data/principal";
import { useDevice } from "@/components/DeviceProvider";
import { MaskedText } from "@/components/MaskedText";
import { WovenPillButton } from "@/components/WovenPillButton";

export function ParallaxDeskSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { device, input, reducedMotion, ready } = useDevice();

  const enableParallax =
    ready &&
    !reducedMotion &&
    input === "mouse" &&
    (device === "desktop" || device === "laptop");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section
      ref={containerRef}
      className="bg-[#F4F1EA] px-3 md:px-4 pb-16 md:pb-24"
    >
      <div className="adaptive-desk-inner relative min-h-[70svh] lg:min-h-[74svh] w-full rounded-2xl overflow-hidden flex items-end lg:items-center p-5 sm:p-7 md:p-14">
        {/* Scroll-linked Background Media (mouse desktop/laptop only) */}
        <motion.div
          className={`absolute inset-0 will-change-transform ${
            enableParallax ? "scale-[1.18]" : "scale-100"
          }`}
          style={enableParallax ? { y: bgY } : undefined}
        >
          <Image
            src={MEDIA.deskCampus}
            alt="Campus walkways and engineering department buildings in Pune"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Subtle Dark Gradient Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#121211]/55 via-[#121211]/20 to-[#121211]/25"
        />

        {/* Floating Left-Anchored Principal's Desk Card */}
        <motion.article
          style={enableParallax ? { y: cardY } : undefined}
          className="relative z-10 bg-[#F4F1EA] rounded-xl p-6 sm:p-8 md:p-12 max-w-[540px] border border-[#D6D2C7]/60 will-change-transform"
        >
          <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F]">
            <span className="w-[6px] h-[6px] rounded-full bg-[#284599] inline-block" />
            <span>From the Principal&apos;s Desk</span>
          </div>

          <MaskedText
            as="h2"
            lines={["Mentoring Minds.", "One Semester at a Time."]}
            className="adaptive-section-heading mt-4 sm:mt-5 font-light text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.09] tracking-[-0.025em] text-[#181817]"
          />

          <p className="mt-4 sm:mt-6 text-[15px] leading-[1.66] text-[#42413D]">
            Technical rigor alone does not define an academic community. Over
            twenty-six years in the classroom and dean&apos;s office, my belief
            has remained simple: when laboratories reward curiosity, faculty are
            supported with trust, and teaching stays anchored in real problems,
            students graduate ready to serve with integrity.
          </p>

          <p className="mt-3 sm:mt-4 text-[14px] leading-[1.6] text-[#7A776F]">
            — Dr. Rajeshwar Deshmukh, Ph.D.
          </p>

          <div className="mt-6 sm:mt-8 flex flex-wrap gap-3">
            <WovenPillButton href="/journey" variant="solid">
              EXPLORE JOURNEY
            </WovenPillButton>
            <WovenPillButton href="/cv" variant="dark">
              PRINTABLE CV
            </WovenPillButton>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
