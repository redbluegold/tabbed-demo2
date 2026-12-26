"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { useDevice } from "@/components/DeviceProvider";

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

/**
 * Enables Lenis smooth-wheel scrolling exclusively on desktop/laptop mouse
 * viewports when reduced-motion is off. Mobile, tablet, and coarse-pointer
 * touch hybrids retain native browser touch momentum with zero scroll hijacking.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const { device, input, reducedMotion, ready } = useDevice();

  const shouldEnableLenis =
    ready &&
    !reducedMotion &&
    input === "mouse" &&
    (device === "desktop" || device === "laptop");

  useEffect(() => {
    if (!shouldEnableLenis) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      duration: 1.25,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [shouldEnableLenis]);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return <>{children}</>;
}
