import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INITIATIVES, MEDIA } from "@/data/principal";
import { MaskedText, RevealBlock } from "@/components/MaskedText";
import { WovenPillButton } from "@/components/WovenPillButton";
import { AdaptiveSnapStrip } from "@/components/AdaptiveSnapStrip";

export const metadata: Metadata = {
  title: "Initiatives & Mentorship",
  description:
    "Strategic academic pillars, doctoral and master's mentorship statistics, and campus laboratory culture under Dr. Rajeshwar Deshmukh.",
};

export default function InitiativesPage() {
  return (
    <div className="bg-[#F4F1EA]">
      {/* Page Intro + Dual Strategic Pillars */}
      <section className="adaptive-page-intro bg-[#F4F1EA] pt-[calc(var(--nav-h)+2.25rem)] md:pt-[calc(var(--nav-h)+3.25rem)] pb-20 md:pb-28 px-5 sm:px-6 md:px-14">
        <div className="mx-auto max-w-[1320px]">
          <div className="border-b border-[#D6D2C7] pb-8 md:pb-12 mb-10 md:mb-14 max-w-4xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F] mb-5">
              <span className="w-[6px] h-[6px] rounded-full bg-[#284599] inline-block" />
              <span>Strategic Pillars</span>
            </div>
            <MaskedText
              as="h1"
              immediate
              lines={["Initiatives, Mentorship", "& Campus Culture."]}
              className="font-light text-[clamp(2.35rem,4.6vw,4rem)] leading-[1.06] tracking-[-0.03em] text-[#181817]"
            />
            <p className="mt-6 max-w-[600px] text-[15px] md:text-[16px] leading-[1.68] text-[#42413D]">
              Translating research grants and industry partnerships into active
              laboratories, funded student fellowships, and interdisciplinary
              studios across campus.
            </p>
          </div>

          <AdaptiveSnapStrip
            label="Strategic Pillars"
            itemCount={INITIATIVES.length}
            desktopGridClassName="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {INITIATIVES.map((item, idx) => (
              <RevealBlock key={item.id} delay={idx * 0.1}>
                <Link
                  href={item.href}
                  className="adaptive-initiative-card relative block aspect-[4/3.5] rounded-xl overflow-hidden group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#284599]"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 768px) 86vw, 50vw"
                    className="object-cover object-center transition-transform duration-[750ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D0F12]/88 via-[#0D0F12]/28 to-transparent"
                  />

                  <div className="relative z-10 h-full p-6 sm:p-9 flex flex-col justify-between">
                    <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-medium text-white/85">
                      <span className="w-[6px] h-[6px] rounded-full bg-white inline-block" />
                      <span>{item.eyebrow}</span>
                    </div>

                    <div className="flex items-end justify-between gap-4 sm:gap-6">
                      <div className="max-w-[440px]">
                        <h2 className="font-light text-[clamp(1.35rem,2.4vw,2.1rem)] leading-[1.13] tracking-[-0.025em] text-white">
                          {item.title}
                        </h2>
                        <p className="mt-2.5 sm:mt-3 text-[13px] sm:text-[14px] leading-[1.55] sm:leading-[1.58] text-white/80">
                          {item.summary}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-white/45 bg-white/10 backdrop-blur-sm text-white flex items-center justify-center shrink-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-[#284599] group-hover:border-[#284599]"
                      >
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                          strokeWidth={1.5}
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </RevealBlock>
            ))}
          </AdaptiveSnapStrip>
        </div>
      </section>

      {/* Mentorship & Culture + Asymmetric Campus Gallery */}
      <section className="bg-[#EAE6DC] py-24 md:py-32 px-6 md:px-14">
        <div className="mx-auto max-w-[1320px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F] mb-6">
                <span className="w-[6px] h-[6px] rounded-full bg-[#284599] inline-block" />
                <span>Mentorship &amp; Culture</span>
              </div>

              <MaskedText
                as="h2"
                lines={["Research is just one", "piece of the puzzle."]}
                className="font-light text-[clamp(2rem,3.5vw,3rem)] leading-[1.09] tracking-[-0.028em] text-[#181817]"
              />

              <p className="mt-6 text-[15px] md:text-[16px] leading-[1.7] text-[#42413D]">
                Enduring engineering departments grow out of daily faculty
                conversations, candid studio critiques, and doctoral scholars
                encouraged to test ideas against civic and industrial realities.
              </p>

              <div className="mt-9 pt-8 border-t border-[#D6D2C7] grid grid-cols-2 gap-6">
                <div>
                  <div className="font-editorial font-light text-4xl tracking-[-0.03em] text-[#181817]">
                    14
                  </div>
                  <div className="mt-1.5 text-[11px] uppercase tracking-[0.14em] text-[#7A776F]">
                    Ph.D. Guided
                  </div>
                </div>
                <div>
                  <div className="font-editorial font-light text-4xl tracking-[-0.03em] text-[#181817]">
                    110+
                  </div>
                  <div className="mt-1.5 text-[11px] uppercase tracking-[0.14em] text-[#7A776F]">
                    M.Tech Advised
                  </div>
                </div>
              </div>

              <div className="mt-9">
                <WovenPillButton href="/contact" variant="solid">
                  SUPERVISION INQUIRY
                </WovenPillButton>
              </div>
            </div>

            <RevealBlock className="lg:col-span-7" delay={0.1}>
              <div className="relative aspect-[16/11] w-full rounded-xl overflow-hidden group">
                <Image
                  src={MEDIA.mentorshipLab}
                  alt="Instrumentation and faculty research collaboration inside an engineering laboratory"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#181817]/45 via-transparent to-transparent"
                />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.14em] text-white/80">
                      Applied Systems Studio
                    </div>
                    <div className="mt-1 font-editorial font-light text-xl tracking-[-0.02em]">
                      Graduate &amp; Doctoral Research Commons
                    </div>
                  </div>
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Asymmetric Campus Gallery */}
          <div className="mt-20 pt-14 border-t border-[#D6D2C7]">
            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F] mb-8">
              <span className="w-[6px] h-[6px] rounded-full bg-[#284599] inline-block" />
              <span>Campus Gallery</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Left Half: 1 Wide Top + 2 Small Bottom */}
              <div className="md:col-span-6 grid grid-cols-2 gap-4">
                <RevealBlock className="col-span-2" delay={0.05}>
                  <div className="relative aspect-[16/9] rounded-xl overflow-hidden group">
                    <Image
                      src={MEDIA.mosaic1}
                      alt="Contemporary multi-level academic library interior"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </RevealBlock>
                <RevealBlock delay={0.12}>
                  <div className="relative aspect-[4/3.6] rounded-xl overflow-hidden group">
                    <Image
                      src={MEDIA.mosaic2}
                      alt="Clean energy and systems testing in an engineering laboratory"
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </RevealBlock>
                <RevealBlock delay={0.18}>
                  <div className="relative aspect-[4/3.6] rounded-xl overflow-hidden group">
                    <Image
                      src={MEDIA.mosaic3}
                      alt="Faculty mentor reviewing engineering hardware with a scholar"
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </RevealBlock>
              </div>

              {/* Right Half: 2 Small Top + 1 Wide Bottom */}
              <div className="md:col-span-6 grid grid-cols-2 gap-4">
                <RevealBlock delay={0.1}>
                  <div className="relative aspect-[4/3.6] rounded-xl overflow-hidden group">
                    <Image
                      src={MEDIA.mosaic4}
                      alt="Students collaborating in a computational engineering studio"
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </RevealBlock>
                <RevealBlock delay={0.16}>
                  <div className="relative aspect-[4/3.6] rounded-xl overflow-hidden group">
                    <Image
                      src={MEDIA.mosaic5}
                      alt="Circular academic library reading hall with tiered bookshelves"
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </RevealBlock>
                <RevealBlock className="col-span-2" delay={0.22}>
                  <div className="relative aspect-[16/9] rounded-xl overflow-hidden group">
                    <Image
                      src={MEDIA.mosaic6}
                      alt="Historic academic study hall encouraging quiet scholarship"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </RevealBlock>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
