import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AFFILIATIONS, CV_DATA, RESEARCH_ARCHIVE } from "@/data/principal";
import { MaskedText } from "@/components/MaskedText";
import { CVPrintButton } from "@/components/CVPrintButton";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description:
    "Printable academic curriculum vitae of Dr. Rajeshwar Deshmukh covering education, leadership tenure, sponsored grants, honors, and board memberships.",
};

export default function CVPage() {
  const journalCount = RESEARCH_ARCHIVE.filter(
    (r) => r.category === "Journals"
  ).length;
  const confCount = RESEARCH_ARCHIVE.filter(
    (r) => r.category === "Conferences"
  ).length;
  const patentCount = RESEARCH_ARCHIVE.filter(
    (r) => r.category === "Patents"
  ).length;

  return (
    <div className="bg-[#F4F1EA] print:bg-white pt-[calc(var(--nav-h)+2.25rem)] md:pt-[calc(var(--nav-h)+3.25rem)] print:pt-0 pb-20 md:pb-32 print:pb-0 px-5 sm:px-6 md:px-14 print:px-0">
      <div className="mx-auto max-w-[1040px]">
        {/* Header Bar */}
        <div className="border-b border-[#D6D2C7] pb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] font-medium text-[#7A776F] mb-4">
              <span className="w-[6px] h-[6px] rounded-full bg-[#284599] inline-block" />
              <span>Curriculum Vitae · Updated 2026</span>
            </div>
            <MaskedText
              as="h1"
              immediate
              lines={["Dr. Rajeshwar Deshmukh"]}
              className="font-light text-[clamp(2.25rem,4.4vw,3.6rem)] leading-[1.06] tracking-[-0.03em] text-[#181817]"
            />
            <p className="mt-3 text-[13px] sm:text-[14px] uppercase tracking-[0.12em] font-medium text-[#284599]">
              Principal &amp; Professor of Mechanical Engineering · Ph.D., FIE,
              SMIEEE
            </p>
            <p className="mt-3 text-[14px] text-[#42413D]">
              Shivajinagar Technical Campus, Pune 411005, Maharashtra ·{" "}
              <a
                href="mailto:principal.deshmukh@engineering-institute.edu.in"
                className="underline underline-offset-4 hover:text-[#284599]"
              >
                principal.deshmukh@engineering-institute.edu.in
              </a>
            </p>
          </div>

          <CVPrintButton />
        </div>

        {/* Profile & Research Interests */}
        <section className="py-10 border-b border-[#D6D2C7] grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-3">
            <h2 className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#7A776F]">
              Academic Profile
            </h2>
          </div>
          <div className="md:col-span-9 space-y-6">
            <p className="text-[15px] leading-[1.72] text-[#42413D]">
              {CV_DATA.profile}
            </p>
            <div className="flex flex-wrap gap-2">
              {CV_DATA.researchInterests.map((interest) => (
                <span
                  key={interest}
                  className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-[#D6D2C7] bg-[#EAE6DC]/60 print:bg-transparent text-[11px] tracking-[0.06em] text-[#181817]"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="py-10 border-b border-[#D6D2C7] grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-3">
            <h2 className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#7A776F]">
              Education
            </h2>
          </div>
          <div className="md:col-span-9 space-y-7">
            {CV_DATA.education.map((edu) => (
              <div
                key={`${edu.degree}-${edu.year}`}
                className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2"
              >
                <div>
                  <h3 className="font-editorial font-normal text-[19px] text-[#181817]">
                    {edu.degree} in {edu.field}
                  </h3>
                  <p className="mt-1 text-[14px] text-[#42413D]">
                    {edu.institution}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-[1.6] text-[#7A776F]">
                    {edu.detail}
                  </p>
                </div>
                <span className="shrink-0 text-[11px] uppercase tracking-[0.14em] font-medium text-[#284599] sm:pt-1">
                  {edu.year}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Leadership Tenure */}
        <section className="py-10 border-b border-[#D6D2C7] grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-3">
            <h2 className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#7A776F]">
              Leadership Tenure
            </h2>
          </div>
          <div className="md:col-span-9 space-y-9">
            {CV_DATA.tenure.map((role) => (
              <div key={`${role.title}-${role.period}`} className="break-inside-avoid">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5">
                  <h3 className="font-editorial font-normal text-[19px] text-[#181817]">
                    {role.title}
                  </h3>
                  <span className="shrink-0 text-[11px] uppercase tracking-[0.14em] font-medium text-[#284599]">
                    {role.period}
                  </span>
                </div>
                <p className="mt-1 text-[14px] text-[#7A776F]">
                  {role.organization}
                </p>
                <ul className="mt-3.5 space-y-2 text-[14px] leading-[1.64] text-[#42413D] list-disc pl-5 marker:text-[#284599]">
                  {role.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Sponsored Research & Grants */}
        <section className="py-10 border-b border-[#D6D2C7] grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-3">
            <h2 className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#7A776F]">
              Major Grants
            </h2>
          </div>
          <div className="md:col-span-9">
            <div className="divide-y divide-[#D6D2C7]">
              {CV_DATA.grants.map((grant) => (
                <div
                  key={grant.title}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 break-inside-avoid"
                >
                  <div>
                    <div className="text-[15px] text-[#181817] font-normal">
                      {grant.title}
                    </div>
                    <div className="mt-1 text-[13px] text-[#7A776F]">
                      {grant.agency} · {grant.role} · {grant.year}
                    </div>
                  </div>
                  <div className="shrink-0 font-editorial font-normal text-[17px] text-[#284599]">
                    {grant.amount}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Honors & Awards */}
        <section className="py-10 border-b border-[#D6D2C7] grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-3">
            <h2 className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#7A776F]">
              Honors &amp; Awards
            </h2>
          </div>
          <div className="md:col-span-9 space-y-4">
            {CV_DATA.honors.map((honor) => (
              <div
                key={honor.title}
                className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 break-inside-avoid"
              >
                <div>
                  <span className="text-[15px] text-[#181817]">
                    {honor.title}
                  </span>
                  <span className="text-[13px] text-[#7A776F]">
                    {" "}
                    — {honor.issuer}
                  </span>
                </div>
                <span className="shrink-0 text-[11px] uppercase tracking-[0.14em] font-medium text-[#284599]">
                  {honor.year}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Boards & Professional Memberships */}
        <section className="py-10 border-b border-[#D6D2C7] grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-3">
            <h2 className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#7A776F]">
              Councils &amp; Boards
            </h2>
          </div>
          <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {AFFILIATIONS.map((aff) => (
              <div key={aff.id} className="break-inside-avoid">
                <div className="text-[14px] font-medium text-[#181817]">
                  {aff.acronym}{" "}
                  <span className="font-normal text-[#7A776F]">
                    ({aff.tenure})
                  </span>
                </div>
                <div className="text-[13px] text-[#42413D] mt-0.5">
                  {aff.role}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Scholarship Summary Link */}
        <section className="pt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-3">
            <h2 className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#7A776F]">
              Publications Index
            </h2>
          </div>
          <div className="md:col-span-9 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-[14px] text-[#42413D]">
              68+ cumulative peer-reviewed works and 9 utility patents (
              {journalCount} featured journals, {confCount} conferences,{" "}
              {patentCount} patents indexed online with formatted citations).
            </p>
            <Link
              href="/research"
              className="print:hidden inline-flex items-center gap-2 shrink-0 text-[11px] uppercase tracking-[0.14em] font-medium text-[#284599] hover:text-[#4D73C3] transition-colors"
            >
              <span>Open Full Archive</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
