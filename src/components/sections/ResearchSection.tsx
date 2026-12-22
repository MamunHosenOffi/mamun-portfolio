import React from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { researchItems as defaultResearchItems, researchThemes as defaultResearchThemes } from "@/data/research";
import type { ResearchItem } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";

export function ResearchSection({ researchItems = defaultResearchItems, researchThemes = defaultResearchThemes }: { researchItems?: ResearchItem[]; researchThemes?: string[] }) {
  return (
    <section
      id="research"
      className="scroll-mt-20 border-b border-[#c7b8a6]/75 bg-[#f2efe8] py-20 sm:py-24 dark:border-[#334155]/75 dark:bg-[#0f172a]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 / Research & Exploration"
          title="Research Questions, Experiments & Notes"
          description="An academic-minded workspace tracking active inquiry in AI/ML, without fabricated publications or unverified claims."
        />

        <div className="mb-8 flex flex-wrap gap-2">
          {researchThemes.map((theme) => (
            <Badge key={theme} variant="outline" className="bg-white dark:bg-[#1e293b]/80">
              {theme}
            </Badge>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {researchItems.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-[#c7b8a6]/75 bg-white p-6 dark:border-[#334155] dark:bg-[#0f172a]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#b46a55] dark:text-[#94a3b8]">
                      <BookOpen className="h-3.5 w-3.5" />
                      {item.type}
                    </span>
                    <span className="font-mono text-[11px] text-[#4c5568] dark:text-[#cbd5e1]">
                      {item.status}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-semibold text-[#0b1320] dark:text-[#f1f5f9]">
                    {item.title}
                  </h3>
                  {item.venue && (
                    <p className="mt-1 font-mono text-[11px] text-[#4c5568] dark:text-[#cbd5e1]">
                      {item.venue}
                    </p>
                  )}
                  <p className="mt-2 text-sm leading-relaxed text-[#1f2a44] dark:text-[#cbd5e1]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#ddd4c7] pt-4 dark:border-[#334155]/75">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    {item.paperUrl && (
                      <a
                        href={item.paperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#b46a55] transition-colors hover:text-[#0b1320] dark:text-[#94a3b8] dark:hover:text-[#f1f5f9]"
                      >
                        Read Paper / PDF <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {item.codeUrl && (
                      <a
                        href={item.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1f2a44] transition-colors hover:text-[#0b1320] dark:text-[#cbd5e1] dark:hover:text-[#f1f5f9]"
                      >
                        Code
                      </a>
                    )}
                    {item.relatedProjectSlug && (
                      <Link
                        href={`/projects/${item.relatedProjectSlug}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#b46a55] transition-colors hover:text-[#0b1320] dark:text-[#94a3b8] dark:hover:text-[#f1f5f9]"
                      >
                        Related Project <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
