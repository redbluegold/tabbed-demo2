"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/principal";
import { MonogramLogo } from "@/components/MonogramLogo";
import { WovenPillButton } from "@/components/WovenPillButton";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const isContactActive = pathname.startsWith("/contact");

  return (
    <>
      <header
        className={`print:hidden fixed top-0 left-0 right-0 z-50 h-[var(--nav-h)] flex items-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "bg-[#F4F1EA]/92 backdrop-blur-md border-b border-[#D6D2C7]/75"
            : "bg-[#F4F1EA]/88 backdrop-blur-sm border-b border-[#D6D2C7]/45"
        } text-[#181817]`}
      >
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-6 md:px-14 flex items-center justify-between gap-4 sm:gap-6">
          {/* Left: Monogram */}
          <Link
            href="/"
            className="inline-flex items-center gap-3 min-h-[44px] group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#284599] rounded-full"
            aria-label="Dr. Rajeshwar Deshmukh Home"
          >
            <MonogramLogo
              size={38}
              className="text-[#181817] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            <span className="hidden xl:inline-block text-[11px] uppercase tracking-[0.16em] font-medium text-[#181817]">
              Dr. R. Deshmukh
            </span>
          </Link>

          {/* Center: Route Tabs */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative py-2 inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium transition-colors duration-300 ${
                    active
                      ? "text-[#284599]"
                      : "text-[#42413D] hover:text-[#181817]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`inline-block w-[5px] h-[5px] rounded-full transition-all duration-300 ${
                      active
                        ? "bg-[#284599] opacity-100 scale-100"
                        : "border border-[#7A776F] opacity-0 scale-50 -ml-2.5 group-hover:opacity-100 group-hover:scale-100 group-hover:ml-0 group-hover:border-[#4D73C3]"
                    }`}
                  />
                  <span>{link.label}</span>
                  {active && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#284599]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Contact Office Pill */}
          <div className="hidden lg:flex items-center gap-4">
            <WovenPillButton
              href="/contact"
              variant={isContactActive ? "solid" : "dark"}
              className="py-2.5 px-5"
            >
              CONTACT OFFICE
            </WovenPillButton>
          </div>

          {/* Mobile Menu Toggle (min 44x44px tap target) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] w-11 h-11 rounded-full border border-[#181817]/25 transition-colors hover:border-[#284599] cursor-pointer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Full-Height Slide-Over Drawer (100dvh) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="print:hidden fixed inset-0 z-40 bg-[#181817]/30 backdrop-blur-[2px] lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              className="print:hidden fixed top-0 right-0 z-40 h-[100dvh] w-full max-w-[420px] bg-[#F4F1EA] text-[#181817] flex flex-col justify-between px-6 sm:px-8 pt-[calc(var(--nav-h)+1.5rem)] pb-8 overflow-y-auto border-l border-[#D6D2C7] lg:hidden"
            >
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col border-t border-[#D6D2C7]"
              >
                {[...NAV_LINKS, { label: "CONTACT", href: "/contact" }].map(
                  (link) => {
                    const active = isActive(link.href);
                    const display =
                      link.label === "CV"
                        ? "Curriculum Vitae"
                        : link.label.charAt(0) + link.label.slice(1).toLowerCase();
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={`min-h-[52px] py-3.5 border-b border-[#D6D2C7] text-[clamp(1.35rem,5vw,1.65rem)] font-light tracking-[-0.025em] flex items-center justify-between transition-colors ${
                          active
                            ? "text-[#284599]"
                            : "text-[#181817] hover:text-[#284599]"
                        }`}
                      >
                        <span>{display}</span>
                        <span
                          aria-hidden="true"
                          className={`w-2.5 h-2.5 rounded-full ${
                            active
                              ? "bg-[#284599]"
                              : "border border-[#181817]/35"
                          }`}
                        />
                      </Link>
                    );
                  }
                )}
              </nav>

              <div className="flex flex-col gap-5 pt-8">
                <WovenPillButton
                  href="/contact"
                  variant="solid"
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-3.5"
                >
                  CONTACT OFFICE
                </WovenPillButton>
                <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.14em] text-[#7A776F]">
                  <span>Pune, Maharashtra</span>
                  <Link
                    href="/cv"
                    onClick={() => setMobileOpen(false)}
                    className="min-h-[44px] inline-flex items-center text-[#181817] underline underline-offset-4"
                  >
                    Save CV as PDF
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
