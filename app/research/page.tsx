import type { Metadata } from "next";
import Image from "next/image";
import { SCHOLARSHIP_ITEMS } from "@/data/principal";
import { MaskedText, RevealBlock } from "@/components/MaskedText";
import { ResearchArchive } from "@/components/ResearchArchive";
import { AdaptiveSnapStrip } from "@/components/AdaptiveSnapStrip";

export const metadata: Metadata = {
  title: "Research & Patents",
  description:
    "Peer-reviewed journal articles, conference keynotes, and granted utility patents authored by Dr. Rajeshwar Deshmukh, with search, filtering, and citation copy.",
};

export default function ResearchPage() {
  return (
    <div className="bg-[#F4F1EA]">
      {/* Page Intro Header */}
      <section className="adaptive-page-intro pt-[calc(var(--nav-h)+2.25rem)] md:pt-[calc(var(--nav-h)+3.25rem)] pb-8 md:pb-10 px-5 sm:px-6 md:px-14 bg-[#F4F1EA]">
        <div className="mx-auto max-w-[1320px]">
          <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F] mb-5">
            <span className="w-[6px] h-[6px] rounded-full bg-[#284599] inline-block" />
            <span>Publications &amp; Patents</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <MaskedText
              as="h1"
              immediate
              lines={["The Threads of", "Scholarship."]}
              className="font-light text-[clamp(2.35rem,4.6vw,4rem)] leading-[1.06] tracking-[-0.03em] text-[#181817]"
            />
            <p className="max-w-[460px] text-[15px] leading-[1.68] text-[#42413D]">
              Filter peer-reviewed journals, international conference keynotes,
              and Indian utility patents. Select &ldquo;Copy Citation&rdquo; on
              any entry to copy formatted bibliographic text.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Filterable Archive */}
      <ResearchArchive />

      {/* Featured Visual Monographs Strip */}
      <section className="bg-[#EAE6DC] py-24 md:py-28 px-6 md:px-14">
        <div className="mx-auto max-w-[1320px]">
          <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F] mb-5">
            <span className="w-[6px] h-[6px] rounded-full bg-[#284599] inline-block" />
            <span>2026 Highlights</span>
          </div>
          <MaskedText
            as="h2"
            lines={["Featured Monographs", "& Keynote Addresses."]}
            className="font-light text-[clamp(1.9rem,3.3vw,2.85rem)] leading-[1.1] tracking-[-0.028em] text-[#181817]"
          />

          <AdaptiveSnapStrip
            label="Featured Monographs"
            itemCount={SCHOLARSHIP_ITEMS.length}
            desktopGridClassName="grid grid-cols-1 md:grid-cols-3 gap-8"
            className="mt-10 md:mt-12"
          >
            {SCHOLARSHIP_ITEMS.map((pub, idx) => (
              <RevealBlock key={pub.id} delay={idx * 0.08}>
                <article className="group">
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-[#181817]">
                    <Image
                      src={pub.image}
                      alt={pub.alt}
                      fill
                      sizes="(max-width: 768px) 86vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-b from-[#0E1014]/72 via-[#0E1014]/25 to-[#0E1014]/45"
                    />
                    <div className="absolute top-5 left-5 right-5 flex items-center justify-between text-[10px] sm:text-[11px] uppercase tracking-[0.14em] font-medium text-white">
                      <span>{pub.date}</span>
                      <span className="text-white/75">{pub.type}</span>
                    </div>
                  </div>

                  <h3 className="mt-5 font-light text-[20px] sm:text-[21px] leading-[1.24] tracking-[-0.02em] text-[#181817]">
                    {pub.title}
                  </h3>
                  <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-[#7A776F]">
                    {pub.venue}
                  </p>
                </article>
              </RevealBlock>
            ))}
          </AdaptiveSnapStrip>
        </div>
      </section>
    </div>
  );
}
