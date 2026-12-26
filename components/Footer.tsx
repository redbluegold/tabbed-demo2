import Link from "next/link";
import { ArrowUpRight, BookOpen, Mail } from "lucide-react";
import { FOOTER_COLUMNS } from "@/data/principal";
import { MonogramLogo } from "@/components/MonogramLogo";

export function Footer() {
  return (
    <footer className="print:hidden bg-black text-white pt-20 pb-12 px-6 md:px-14">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/15">
          {/* Brand Monogram & Address */}
          <div className="md:col-span-4 flex flex-col justify-between gap-8">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-3.5 group"
                aria-label="Back to Overview"
              >
                <MonogramLogo
                  size={44}
                  className="text-white transition-transform duration-500 group-hover:scale-105"
                />
                <div>
                  <div className="text-[12px] uppercase tracking-[0.14em] font-medium text-white">
                    Dr. Rajeshwar Deshmukh
                  </div>
                  <div className="text-[11px] text-[#7A776F] mt-0.5">
                    Principal &amp; Professor of Engineering
                  </div>
                </div>
              </Link>

              <p className="mt-6 text-[13px] leading-[1.68] text-[#7A776F] max-w-[290px]">
                Administrative Block, Second Floor
                <br />
                Shivajinagar Technical Campus
                <br />
                Pune 411005, Maharashtra, India
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                aria-label="Connect via Office"
                className="w-10 h-10 rounded-full border border-white/25 inline-flex items-center justify-center text-[11px] font-medium tracking-[0.04em] text-white/85 hover:border-[#4D73C3] hover:text-[#4D73C3] transition-colors"
              >
                in
              </Link>
              <Link
                href="/research"
                aria-label="Publications & Patents Archive"
                className="w-10 h-10 rounded-full border border-white/25 inline-flex items-center justify-center text-white/85 hover:border-[#4D73C3] hover:text-[#4D73C3] transition-colors"
              >
                <BookOpen className="w-4 h-4" strokeWidth={1.35} />
              </Link>
              <a
                href="mailto:principal.deshmukh@engineering-institute.edu.in"
                aria-label="Email Secretariat"
                className="w-10 h-10 rounded-full border border-white/25 inline-flex items-center justify-center text-white/85 hover:border-[#4D73C3] hover:text-[#4D73C3] transition-colors"
              >
                <Mail className="w-4 h-4" strokeWidth={1.35} />
              </a>
            </div>
          </div>

          {/* 4 Uppercase Link Columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#7A776F] mb-5">
                  {col.heading}
                </h3>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[12px] uppercase tracking-[0.1em] text-white/85 hover:text-[#4D73C3] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="pt-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
            <div className="flex items-center gap-2.5">
              {["NAAC A+", "NBA", "ISO 9001"].map((mark) => (
                <span
                  key={mark}
                  className="inline-flex items-center px-3 py-1.5 rounded-full border border-white/20 text-[10px] uppercase tracking-[0.14em] text-white/75"
                >
                  {mark}
                </span>
              ))}
            </div>
            <p className="text-[11px] uppercase tracking-[0.1em] text-[#7A776F]">
              © 2026 Office of Dr. Rajeshwar Deshmukh
            </p>
          </div>

          <Link
            href="/contact"
            className="dispatch-link font-editorial font-light text-[clamp(1.35rem,2.2vw,1.9rem)] tracking-[-0.02em] text-white hover:text-[#4D73C3] transition-colors self-start lg:self-auto"
          >
            <span>Write to the Principal&apos;s Office</span>
            <ArrowUpRight className="w-5 h-5" strokeWidth={1.35} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
