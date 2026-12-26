import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  FileText,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import { HOME_IMPACT_METRICS, type ImpactMetric } from "@/data/principal";
import { HeroSection } from "@/components/HeroSection";
import { ParallaxDeskSection } from "@/components/ParallaxDeskSection";
import { MaskedText, RevealBlock } from "@/components/MaskedText";
import { WovenPillButton } from "@/components/WovenPillButton";

function renderImpactIcon(icon: ImpactMetric["icon"]) {
  const cls = "w-7 h-7 text-[#284599] shrink-0";
  switch (icon) {
    case "award":
      return <Award className={cls} strokeWidth={1.25} />;
    case "briefcase":
      return <Briefcase className={cls} strokeWidth={1.25} />;
    case "landmark":
      return <Landmark className={cls} strokeWidth={1.25} />;
    case "fileText":
      return <FileText className={cls} strokeWidth={1.25} />;
    case "shieldCheck":
      return <ShieldCheck className={cls} strokeWidth={1.25} />;
  }
}

export default function HomePage() {
  return (
    <div className="bg-[#F4F1EA]">
      {/* 1. Personal 50/50 Editorial Split Hero */}
      <HeroSection />

      {/* 2. From the Principal's Desk (Parallax Feature) */}
      <ParallaxDeskSection />

      {/* 3. Academic & Institutional Impact (4-Card Symmetric Grid) */}
      <section className="adaptive-section bg-[#EAE6DC] py-20 md:py-32 px-5 sm:px-6 md:px-14">
        <div className="mx-auto max-w-[1320px]">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F] mb-5 sm:mb-6">
              <span className="w-[6px] h-[6px] rounded-full bg-[#284599] inline-block" />
              <span>Career Snapshot</span>
            </div>

            <MaskedText
              as="h2"
              lines={["Academic & Institutional", "Impact."]}
              className="adaptive-section-heading font-light text-[clamp(1.9rem,3.9vw,3.3rem)] leading-[1.09] tracking-[-0.028em] text-[#181817]"
            />
          </div>

          <div className="adaptive-impact-grid grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 max-w-4xl mx-auto mt-10 sm:mt-14">
            {HOME_IMPACT_METRICS.map((metric, idx) => (
              <RevealBlock key={metric.id} delay={idx * 0.08}>
                <article className="adaptive-impact-card h-full border border-[#D6D2C7] rounded-xl p-7 sm:p-8 md:p-10 bg-[#F4F1EA] transition-colors duration-300 hover:border-[#284599]/50">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-editorial font-light text-[clamp(2.35rem,3.8vw,3.2rem)] leading-[1.05] tracking-[-0.03em] text-[#181817]">
                        {metric.value}
                      </div>
                      <div className="mt-2 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F]">
                        {metric.label}
                      </div>
                    </div>
                    {renderImpactIcon(metric.icon)}
                  </div>

                  <div className="border-b border-[#D6D2C7] my-6" />

                  <p className="text-[14px] md:text-[15px] leading-[1.64] text-[#42413D]">
                    {metric.context}
                  </p>
                </article>
              </RevealBlock>
            ))}
          </div>

          {/* Explore Other Tabs Strip */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
            <WovenPillButton href="/research" variant="solid">
              <span>BROWSE PUBLICATIONS</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </WovenPillButton>
            <WovenPillButton href="/initiatives" variant="dark">
              MENTORSHIP &amp; INITIATIVES
            </WovenPillButton>
          </div>
          <p className="mt-6 text-center text-[12px] text-[#7A776F]">
            Looking to invite Dr. Deshmukh for a keynote, thesis review, or
            advisory panel?{" "}
            <Link
              href="/contact"
              className="text-[#284599] underline underline-offset-4 hover:text-[#4D73C3]"
            >
              Write to the Principal&apos;s Office
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
