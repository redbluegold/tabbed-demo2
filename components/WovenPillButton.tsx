"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";

const BAR_COUNT = 10;

interface WovenPillButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "light" | "dark" | "solid";
  className?: string;
  ariaLabel?: string;
}

export function WovenPillButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "dark",
  className = "",
  ariaLabel,
}: WovenPillButtonProps) {
  const [hovered, setHovered] = useState(false);

  const baseStyles =
    "adaptive-touch-btn relative inline-flex items-center justify-center rounded-full overflow-hidden px-6 py-3 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium transition-colors duration-300 cursor-pointer whitespace-nowrap select-none";

  const variantStyles =
    variant === "light"
      ? "border border-white/55 text-white hover:border-[#4D73C3]"
      : variant === "solid"
        ? "border border-[#284599] bg-[#284599] text-white hover:border-[#4D73C3]"
        : "border border-[#181817]/30 text-[#181817] hover:border-[#4D73C3]";

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex"
      >
        {Array.from({ length: BAR_COUNT }).map((_, index) => (
          <motion.span
            key={index}
            className="flex-1 h-full bg-[#4D73C3] origin-bottom"
            initial={false}
            animate={{ scaleY: hovered ? 1 : 0 }}
            transition={{
              duration: 0.38,
              delay: index * 0.018,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        ))}
      </span>
      <span
        className={`relative z-10 inline-flex items-center gap-2 transition-colors duration-300 ${
          hovered ? "text-white" : ""
        }`}
      >
        {children}
      </span>
    </>
  );

  const sharedProps = {
    className: `${baseStyles} ${variantStyles} ${className}`,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocus: () => setHovered(true),
    onBlur: () => setHovered(false),
    "aria-label": ariaLabel,
  };

  if (href) {
    if (href.startsWith("/")) {
      return (
        <Link href={href} onClick={onClick} {...sharedProps}>
          {content}
        </Link>
      );
    }
    return (
      <a href={href} onClick={onClick} {...sharedProps}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} {...sharedProps}>
      {content}
    </button>
  );
}
