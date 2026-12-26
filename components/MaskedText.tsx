"use client";

import React, { useRef } from "react";
import { motion, useInView } from "motion/react";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface MaskedTextProps {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  immediate?: boolean;
  delayOffset?: number;
  stagger?: number;
  duration?: number;
}

export function MaskedText({
  lines,
  as = "h2",
  className = "",
  immediate = false,
  delayOffset = 0,
  stagger = 0.09,
  duration = 0.85,
}: MaskedTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, {
    once: true,
    amount: "some",
  });

  const shouldReveal = immediate || isInView;
  const Tag = as;

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {lines.map((line, index) => (
          <span
            key={`${line}-${index}`}
            className="block overflow-hidden pb-[0.16em] -mb-[0.08em]"
          >
            <motion.span
              className="block will-change-transform"
              initial={{ y: "105%", opacity: 0.98 }}
              animate={
                shouldReveal
                  ? { y: "0%", opacity: 1 }
                  : { y: "105%", opacity: 0.98 }
              }
              transition={{
                duration,
                delay: delayOffset + index * stagger,
                ease: EDITORIAL_EASE,
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </Tag>
    </div>
  );
}

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function RevealBlock({
  children,
  className = "",
  delay = 0,
  yOffset = 28,
}: RevealBlockProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.72,
        delay,
        ease: EDITORIAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}
