"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/principal";
import { MonogramLogo } from "@/components/MonogramLogo";
import { WovenPillButton } from "@/components/WovenPillButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "bg-[#F4F1EA]/90 backdrop-blur-md border-b border-[#D6D2C7]/60 text-[#181817] py-3.5"
            : "bg-transparent border-b border-transparent text-white py-6 md:py-7"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-7 md:px-14 flex items-center justify-between gap-6">
          {/* Left: Monogram */}
          <a
            href="#top"
            className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#284599] rounded-full"
            aria-label="Dr. Rajeshwar Deshmukh Home"
          >
            <MonogramLogo
              size={38}
              className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            <span className="hidden xl:inline-block text-[11px] uppercase tracking-[0.16em] font-medium opacity-90">
              Dr. R. Deshmukh
            </span>
          </a>

          {/* Center: Uppercase Anchor Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-9"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium transition-opacity duration-300 hover:opacity-75"
              >
                <span
                  aria-hidden="true"
                  className={`inline-block w-[6px] h-[6px] rounded-full border transition-all duration-300 ${
                    scrolled ? "border-[#181817]/40" : "border-white/50"
                  } opacity-0 scale-50 -ml-3.5 mr-0 group-hover:opacity-100 group-hover:scale-100 group-hover:ml-0 group-hover:border-[#4D73C3]`}
                />
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          {/* Right: Woven Pill CTA + CV */}
          <div className="hidden lg:flex items-center gap-5">
            <WovenPillButton
              href="#contact"
              variant={scrolled ? "dark" : "light"}
              className="py-2.5 px-5"
            >
              CONTACT OFFICE
            </WovenPillButton>
            <a
              href="#contact"
              className={`text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium transition-colors duration-300 underline-offset-4 hover:underline ${
                scrolled
                  ? "text-[#181817] hover:text-[#284599]"
                  : "text-white hover:text-white/80"
              }`}
            >
              CV
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-current/30 transition-colors hover:border-[#4D73C3]"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#F4F1EA] text-[#181817] flex flex-col justify-between px-7 pt-28 pb-12 lg:hidden"
          >
            <nav className="flex flex-col border-t border-[#D6D2C7]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-5 border-b border-[#D6D2C7] text-2xl font-light tracking-[-0.025em] flex items-center justify-between hover:text-[#284599] transition-colors"
                >
                  <span>
                    {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                  </span>
                  <span className="w-2 h-2 rounded-full border border-[#181817]/40" />
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-5">
              <WovenPillButton
                href="#contact"
                variant="dark"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3.5"
              >
                CONTACT OFFICE
              </WovenPillButton>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#7A776F]">
                <span>Pune, Maharashtra</span>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="text-[#181817] underline underline-offset-4"
                >
                  Curriculum Vitae
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
