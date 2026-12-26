import type { Metadata } from "next";
import { ManifestoSection } from "@/components/ManifestoSection";
import { LeadershipJourney } from "@/components/LeadershipJourney";
import { AffiliationGrid } from "@/components/AffiliationGrid";
import { MaskedText } from "@/components/MaskedText";

export const metadata: Metadata = {
  title: "Academic Journey",
  description:
    "Academic vision, three-phase leadership trajectory, and national council affiliations of Dr. Rajeshwar Deshmukh.",
};

export default function JourneyPage() {
  return (
    <div className="bg-[#F4F1EA]">
      {/* Page Intro Header */}
      <section className="adaptive-page-intro pt-[calc(var(--nav-h)+2.25rem)] md:pt-[calc(var(--nav-h)+3.25rem)] pb-6 px-5 sm:px-6 md:px-14 bg-[#F4F1EA]">
        <div className="mx-auto max-w-[1320px] border-b border-[#D6D2C7] pb-8 md:pb-12">
          <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F] mb-5">
            <span className="w-[6px] h-[6px] rounded-full bg-[#284599] inline-block" />
            <span>Journey &amp; Governance</span>
          </div>
          <MaskedText
            as="h1"
            immediate
            lines={["Vision, Trajectory", "& Institutional Stewardship."]}
            className="font-light text-[clamp(2.35rem,4.6vw,4rem)] leading-[1.06] tracking-[-0.03em] text-[#181817] max-w-4xl"
          />
        </div>
      </section>

      {/* Academic Vision Dynamic Slider */}
      <ManifestoSection />

      {/* Interactive 3-Phase Leadership Trajectory Wheel */}
      <LeadershipJourney />

      {/* Academic Councils & Affiliations Hover Grid */}
      <AffiliationGrid />
    </div>
  );
}
