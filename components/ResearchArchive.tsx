"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Search, X } from "lucide-react";
import {
  RESEARCH_ARCHIVE,
  type ResearchCategory,
  type ResearchEntry,
} from "@/data/principal";

type FilterOption = "All" | ResearchCategory;

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Journals",
  "Conferences",
  "Patents",
];

function copyTextFallback(text: string) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

export function ResearchArchive() {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const counts = useMemo(
    () => ({
      All: RESEARCH_ARCHIVE.length,
      Journals: RESEARCH_ARCHIVE.filter((i) => i.category === "Journals").length,
      Conferences: RESEARCH_ARCHIVE.filter((i) => i.category === "Conferences")
        .length,
      Patents: RESEARCH_ARCHIVE.filter((i) => i.category === "Patents").length,
    }),
    []
  );

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESEARCH_ARCHIVE.filter((item) => {
      const matchesFilter = filter === "All" || item.category === filter;
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.authors.toLowerCase().includes(q) ||
        item.venue.toLowerCase().includes(q) ||
        item.identifier.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        String(item.year).includes(q)
      );
    }).sort((a, b) => b.year - a.year);
  }, [filter, query]);

  const handleCopy = async (entry: ResearchEntry) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(entry.citation);
      } else {
        copyTextFallback(entry.citation);
      }
    } catch {
      copyTextFallback(entry.citation);
    }

    setCopiedId(entry.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === entry.id ? null : prev));
    }, 2200);
  };

  return (
    <section className="bg-[#F4F1EA] pb-24 md:pb-32 px-6 md:px-14">
      <div className="mx-auto max-w-[1320px]">
        {/* Filter Pills + Hairline Search Controls */}
        <div className="border-y border-[#D6D2C7] py-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div
            role="tablist"
            aria-label="Filter publications and patents"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option)}
                  className={`relative rounded-full px-5 py-2.5 min-h-[44px] text-[11px] uppercase tracking-[0.14em] font-medium transition-colors duration-300 cursor-pointer border ${
                    active
                      ? "text-white border-[#284599]"
                      : "text-[#42413D] border-[#D6D2C7] hover:border-[#284599]/60 hover:text-[#181817]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="researchFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-[#284599]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span>{option}</span>
                    <span
                      className={`text-[10px] ${
                        active ? "text-white/80" : "text-[#7A776F]"
                      }`}
                    >
                      {counts[option]}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-[340px]">
            <Search
              className="w-4 h-4 text-[#7A776F] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.5}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="SEARCH TITLE, AUTHOR, YEAR, DOI..."
              aria-label="Search publications and patents"
              className="w-full border-b border-[#D6D2C7] bg-transparent pl-7 pr-9 py-3 min-h-[44px] text-[16px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#181817] placeholder:text-[#7A776F]/70 focus:border-[#284599] outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-[#7A776F] hover:text-[#181817] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>
            )}
          </div>
        </div>

        {/* Result Count Metadata */}
        <div className="mt-6 flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#7A776F]">
          <span>
            Showing {filteredEntries.length} of {RESEARCH_ARCHIVE.length} selected
            records
          </span>
          <span className="hidden sm:inline">Sorted newest first</span>
        </div>

        {/* Archive List */}
        <div className="mt-8 space-y-5">
          <AnimatePresence mode="popLayout">
            {filteredEntries.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-xl border border-[#D6D2C7] bg-[#EAE6DC]/50 p-12 text-center"
              >
                <p className="font-editorial font-light text-2xl text-[#181817]">
                  No matching publications or patents found.
                </p>
                <p className="mt-2 text-[14px] text-[#7A776F]">
                  Try clearing the search query or switching to &ldquo;All&rdquo;
                  records.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFilter("All");
                    setQuery("");
                  }}
                  className="mt-6 rounded-full border border-[#181817]/30 px-5 py-2.5 text-[11px] uppercase tracking-[0.14em] font-medium text-[#181817] hover:border-[#284599] hover:text-[#284599] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : (
              filteredEntries.map((entry) => {
                const isCopied = copiedId === entry.id;
                return (
                  <motion.article
                    key={entry.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{
                      duration: 0.34,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="rounded-xl border border-[#D6D2C7] bg-[#F4F1EA] p-6 sm:p-8 transition-colors duration-300 hover:border-[#284599]/55"
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                      <div className="min-w-0 flex-1">
                        {/* Year + Category Badges */}
                        <div className="flex flex-wrap items-center gap-2.5 mb-3.5">
                          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#284599] text-white text-[10px] uppercase tracking-[0.14em] font-medium">
                            {entry.year}
                          </span>
                          <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#D6D2C7] bg-[#EAE6DC]/60 text-[#42413D] text-[10px] uppercase tracking-[0.14em] font-medium">
                            {entry.category}
                          </span>
                          <span className="text-[11px] text-[#7A776F] tracking-[0.04em]">
                            {entry.identifier}
                          </span>
                        </div>

                        <h2 className="font-light text-[clamp(1.25rem,2vw,1.65rem)] leading-[1.24] tracking-[-0.02em] text-[#181817]">
                          {entry.title}
                        </h2>

                        <p className="mt-2.5 text-[14px] text-[#42413D]">
                          {entry.authors} ·{" "}
                          <span className="text-[#7A776F]">{entry.venue}</span>
                        </p>

                        <p className="mt-3 text-[14px] leading-[1.64] text-[#42413D]/90 max-w-[760px]">
                          {entry.summary}
                        </p>
                      </div>

                      {/* Working Copy Citation Button */}
                      <div className="shrink-0 md:pt-1">
                        <button
                          type="button"
                          onClick={() => handleCopy(entry)}
                          className={`adaptive-touch-btn inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 min-h-[44px] text-[11px] uppercase tracking-[0.14em] font-medium border transition-all duration-300 cursor-pointer whitespace-nowrap ${
                            isCopied
                              ? "border-[#284599] bg-[#284599] text-white"
                              : "border-[#181817]/25 text-[#181817] hover:border-[#284599] hover:text-[#284599]"
                          }`}
                          aria-live="polite"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5" strokeWidth={1.75} />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                              <span>Copy Citation</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
