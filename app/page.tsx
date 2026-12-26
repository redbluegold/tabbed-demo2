import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  FileText,
  Landmark,
  Mail,
  ShieldCheck,
} from "lucide-react";
import {
  FOOTER_COLUMNS,
  IMPACT_METRICS,
  INITIATIVES,
  MEDIA,
  SCHOLARSHIP_ITEMS,
  type ImpactMetric,
} from "@/data/principal";
import { Navbar } from "@/components/Navbar";
import { MonogramLogo } from "@/components/MonogramLogo";
import { HeroSection } from "@/components/HeroSection";
import { ManifestoSection } from "@/components/ManifestoSection";
import { MaskedText, RevealBlock } from "@/components/MaskedText";
import { WovenPillButton } from "@/components/WovenPillButton";
import { ParallaxDeskSection } from "@/components/ParallaxDeskSection";
import { LeadershipJourney } from "@/components/LeadershipJourney";
import { AffiliationGrid } from "@/components/AffiliationGrid";
import { OfficeContactForm } from "@/components/OfficeContactForm";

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
    <div className="min-h-screen bg-[#F4F1EA] text-[#181817]">
      {/* 1. Contextual Editorial Header */}
      <Navbar />

      <main>
        {/* 2. Inset Full-Viewport Hero + Auto-Cycling News Ticker */}
        <HeroSection />

        {/* 3. Dynamic Centered Manifesto */}
        <ManifestoSection />

        {/* 4. Dual Full-Bleed Initiative Cards */}
        <section
          id="initiatives"
          className="bg-[#F4F1EA] pb-28 md:pb-36 px-6 md:px-14"
        >
          <div className="mx-auto max-w-[1320px]">
            <div className="max-w-2xl mb-12 md:mb-14">
              <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F] mb-5">
                <span className="w-[6px] h-[6px] rounded-full bg-[#284599] inline-block" />
                <span>Strategic Pillars</span>
              </div>
              <MaskedText
                as="h2"
                lines={["Working Together Toward", "Academic Excellence."]}
                className="font-light text-[clamp(2rem,3.9vw,3.35rem)] leading-[1.09] tracking-[-0.028em] text-[#181817]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {INITIATIVES.map((item, idx) => (
                <RevealBlock key={item.id} delay={idx * 0.1}>
                  <a
                    href={item.href}
                    className="relative block aspect-[4/3.6] rounded-xl overflow-hidden group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#284599]"
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-[750ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0D0F12]/88 via-[#0D0F12]/28 to-transparent"
                    />

                    <div className="relative z-10 h-full p-7 sm:p-9 flex flex-col justify-between">
                      <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] font-medium text-white/85">
                        <span className="w-[6px] h-[6px] rounded-full bg-white inline-block" />
                        <span>{item.eyebrow}</span>
                      </div>

                      <div className="flex items-end justify-between gap-6">
                        <div className="max-w-[440px]">
                          <h3 className="font-light text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.13] tracking-[-0.025em] text-white">
                            {item.title}
                          </h3>
                          <p className="mt-3 text-[14px] leading-[1.58] text-white/80">
                            {item.summary}
                          </p>
                        </div>

                        <span
                          aria-hidden="true"
                          className="w-12 h-12 rounded-full border border-white/45 bg-white/10 backdrop-blur-sm text-white flex items-center justify-center shrink-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-[#284599] group-hover:border-[#284599]"
                        >
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                            strokeWidth={1.5}
                          />
                        </span>
                      </div>
                    </div>
                  </a>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Full-Bleed Campus Media + Floating Principal's Desk Card */}
        <ParallaxDeskSection />

        {/* 6. Interactive 3-Phase Leadership Journey + Orbital Diagram */}
        <LeadershipJourney />

        {/* 7. Institutional Impact Metrics (Hairline Card Grid) */}
        <section
          id="impact"
          className="bg-[#F4F1EA] py-28 md:py-36 px-6 md:px-14"
        >
          <div className="mx-auto max-w-[1320px]">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F] mb-6">
                <span className="w-[6px] h-[6px] rounded-full bg-[#284599] inline-block" />
                <span>Institutional Impact</span>
              </div>

              <MaskedText
                as="h2"
                lines={["Building Lasting", "Academic Infrastructure."]}
                className="font-light text-[clamp(2rem,3.9vw,3.35rem)] leading-[1.09] tracking-[-0.028em] text-[#181817]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-14">
              {IMPACT_METRICS.map((metric, idx) => {
                const isFifth = idx === 4;
                return (
                  <RevealBlock
                    key={metric.id}
                    delay={idx * 0.08}
                    className={
                      isFifth
                        ? "md:col-span-2 md:w-[calc(50%-0.75rem)] md:mx-auto"
                        : ""
                    }
                  >
                    <article className="h-full border border-[#D6D2C7] rounded-xl p-8 md:p-10 bg-[#F4F1EA] transition-colors duration-300 hover:border-[#284599]/50">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="font-editorial font-light text-[clamp(2.35rem,3.8vw,3.25rem)] leading-[1.05] tracking-[-0.03em] text-[#181817]">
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
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. Editorial Mentorship Split + Asymmetric Campus Mosaic */}
        <section
          id="mentorship"
          className="bg-[#EAE6DC] py-28 md:py-32 px-6 md:px-14"
        >
          <div className="mx-auto max-w-[1320px]">
            {/* Top 12-Col Split */}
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
                  Strong engineering campuses are built through daily faculty
                  conversations, open studio critiques, and doctoral scholars
                  encouraged to test ideas against real civic and industrial
                  constraints.
                </p>

                <div className="mt-9 pt-8 border-t border-[#D6D2C7] grid grid-cols-2 gap-6">
                  <div>
                    <div className="font-editorial font-light text-4xl tracking-[-0.03em] text-[#181817]">
                      14
                    </div>
                    <div className="mt-1.5 text-[11px] uppercase tracking-[0.14em] text-[#7A776F]">
                      Ph.D. Scholars Guided
                    </div>
                  </div>
                  <div>
                    <div className="font-editorial font-light text-4xl tracking-[-0.03em] text-[#181817]">
                      110+
                    </div>
                    <div className="mt-1.5 text-[11px] uppercase tracking-[0.14em] text-[#7A776F]">
                      M.Tech Theses Advised
                    </div>
                  </div>
                </div>

                <div className="mt-9">
                  <WovenPillButton href="#contact" variant="solid">
                    SUPERVISION INQUIRY
                  </WovenPillButton>
                </div>
              </div>

              <RevealBlock className="lg:col-span-7" delay={0.1}>
                <div className="relative aspect-[4/4.6] max-h-[680px] w-full rounded-xl overflow-hidden group">
                  <Image
                    src={MEDIA.mentorPortrait}
                    alt="Portrait of Dr. Rajeshwar Deshmukh, Principal and Professor of Engineering"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#181817]/45 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.14em] text-white/80">
                        Principal &amp; Professor
                      </div>
                      <div className="mt-1 font-editorial font-light text-xl tracking-[-0.02em]">
                        Dr. Rajeshwar Deshmukh
                      </div>
                    </div>
                    <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.14em] text-white/80">
                      Ph.D. · FIE · SMIEEE
                    </span>
                  </div>
                </div>
              </RevealBlock>
            </div>

            {/* Asymmetric Campus Mosaic */}
            <div className="mt-20 grid grid-cols-1 md:grid-cols-12 gap-4">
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
        </section>

        {/* 9. Academic Boards & Councils Hover-Fill Grid */}
        <AffiliationGrid />

        {/* 10. Selected Publications & Keynotes */}
        <section
          id="research"
          className="bg-[#EAE6DC] py-28 md:py-32 px-6 md:px-14"
        >
          <div className="mx-auto max-w-[1320px]">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F] mb-6">
                <span className="w-[6px] h-[6px] rounded-full bg-[#284599] inline-block" />
                <span>Publications &amp; Keynotes</span>
              </div>

              <MaskedText
                as="h2"
                lines={["The Threads of Scholarship."]}
                className="font-light text-[clamp(2rem,3.9vw,3.35rem)] leading-[1.09] tracking-[-0.028em] text-[#181817]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
              {SCHOLARSHIP_ITEMS.map((pub, idx) => (
                <RevealBlock key={pub.id} delay={idx * 0.1}>
                  <article className="group cursor-pointer">
                    <div className="relative aspect-square rounded-xl overflow-hidden bg-[#181817]">
                      <Image
                        src={pub.image}
                        alt={pub.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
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

                    <h3 className="mt-6 font-light text-[22px] leading-[1.24] tracking-[-0.02em] text-[#181817] transition-colors duration-300 group-hover:text-[#284599]">
                      {pub.title}
                    </h3>
                    <p className="mt-2.5 text-[11px] uppercase tracking-[0.14em] text-[#7A776F]">
                      {pub.venue}
                    </p>
                  </article>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Office of the Principal — Minimalist Split Contact */}
        <OfficeContactForm />
      </main>

      {/* 12. Deep Black Architectural Footer */}
      <footer className="bg-black text-white pt-20 pb-12 px-6 md:px-14">
        <div className="mx-auto max-w-[1320px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/15">
            {/* Brand Monogram & Address */}
            <div className="md:col-span-4 flex flex-col justify-between gap-8">
              <div>
                <a
                  href="#top"
                  className="inline-flex items-center gap-3.5 group"
                  aria-label="Back to top"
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
                </a>

                <p className="mt-6 text-[13px] leading-[1.68] text-[#7A776F] max-w-[290px]">
                  Administrative Block, Second Floor
                  <br />
                  Shivajinagar Technical Campus
                  <br />
                  Pune 411005, Maharashtra, India
                </p>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="#contact"
                  aria-label="LinkedIn profile"
                  className="w-10 h-10 rounded-full border border-white/25 inline-flex items-center justify-center text-[11px] font-medium tracking-[0.04em] text-white/85 hover:border-[#4D73C3] hover:text-[#4D73C3] transition-colors"
                >
                  in
                </a>
                <a
                  href="#research"
                  aria-label="Google Scholar archive"
                  className="w-10 h-10 rounded-full border border-white/25 inline-flex items-center justify-center text-white/85 hover:border-[#4D73C3] hover:text-[#4D73C3] transition-colors"
                >
                  <BookOpen className="w-4 h-4" strokeWidth={1.35} />
                </a>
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
                        <a
                          href={link.href}
                          className="text-[12px] uppercase tracking-[0.1em] text-white/85 hover:text-[#4D73C3] transition-colors"
                        >
                          {link.label}
                        </a>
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

            <a
              href="#contact"
              className="dispatch-link font-editorial font-light text-[clamp(1.35rem,2.2vw,1.9rem)] tracking-[-0.02em] text-white hover:text-[#4D73C3] transition-colors self-start lg:self-auto"
            >
              <span>Subscribe to Academic Dispatch</span>
              <ArrowUpRight className="w-5 h-5" strokeWidth={1.35} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
