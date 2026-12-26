"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface AdaptiveSnapStripProps {
  children: React.ReactNode;
  desktopGridClassName: string;
  label: string;
  itemCount: number;
  className?: string;
}

/**
 * Renders a native horizontal scroll-snap track (84vw peeking cards on mobile,
 * 46vw on tablet portrait/touch) with Prev/Next controls, seamlessly becoming
 * the full multi-column CSS grid on wide laptop/desktop mouse viewports.
 */
export function AdaptiveSnapStrip({
  children,
  desktopGridClassName,
  label,
  itemCount,
  className = "",
}: AdaptiveSnapStripProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const firstChild = el.firstElementChild as HTMLElement | null;
    if (!firstChild) return;
    const step = firstChild.offsetWidth + 16;
    if (step <= 0) return;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIdx(Math.max(0, Math.min(itemCount - 1, idx)));
  };

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(itemCount - 1, index));
    const target = el.children[clamped] as HTMLElement | undefined;
    if (target) {
      el.scrollTo({ left: target.offsetLeft - 4, behavior: "smooth" });
      setActiveIdx(clamped);
    }
  };

  return (
    <div className={className}>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        aria-label={label}
        className={`adaptive-snap-track ${desktopGridClassName}`}
      >
        {children}
      </div>

      {/* Controls shown only when snap mode is active (mobile / tablet / touch) */}
      <div className="adaptive-snap-controls mt-5 items-center justify-between gap-4">
        <div className="flex items-center gap-2" aria-hidden="true">
          {Array.from({ length: itemCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToIndex(idx)}
              className={`h-[3px] rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIdx ? "w-8 bg-[#284599]" : "w-3 bg-[#D6D2C7]"
              }`}
              aria-label={`Slide ${idx + 1} of ${itemCount}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToIndex(activeIdx - 1)}
            disabled={activeIdx <= 0}
            aria-label={`Previous ${label}`}
            className="w-11 h-11 rounded-full border border-[#D6D2C7] bg-[#F4F1EA] inline-flex items-center justify-center text-[#181817] disabled:opacity-35 hover:border-[#284599] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIdx + 1)}
            disabled={activeIdx >= itemCount - 1}
            aria-label={`Next ${label}`}
            className="w-11 h-11 rounded-full border border-[#D6D2C7] bg-[#F4F1EA] inline-flex items-center justify-center text-[#181817] disabled:opacity-35 hover:border-[#284599] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </div>
  );
}
