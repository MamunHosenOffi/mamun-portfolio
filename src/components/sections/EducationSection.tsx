import React from "react";
import { GraduationCap } from "lucide-react";
import { educationData as defaultEducationData } from "@/data/education";
import type { EducationEntry } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";

export function EducationSection({ educationData = defaultEducationData }: { educationData?: EducationEntry[] }) {
  return (
    <section
      id="education"
      className="border-b border-[#c7b8a6]/75 bg-[#f2efe8] py-20 sm:py-24 dark:border-[#334155]/75 dark:bg-[#0f172a]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="07 / Education"
          title="Academic Timeline"
          description="Undergraduate Computer Science and Engineering foundation with editable institution, period, and coursework fields."
        />

        <div className="space-y-6">
          {educationData.map((entry) => (
            <Reveal key={entry.id}>
              <div className="relative rounded-xl border border-[#c7b8a6]/75 bg-white p-6 sm:p-8 dark:border-[#334155] dark:bg-[#0f172a]">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#c7b8a6]/75 bg-[#f2efe8] text-[#b46a55] dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#94a3b8]">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#0b1320] dark:text-[#f1f5f9]">
                        {entry.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#1f2a44] dark:text-[#cbd5e1]">
                        {entry.institution}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">{entry.status}</Badge>
                    <span className="font-mono text-xs text-[#4c5568] dark:text-[#cbd5e1]">
                      {entry.period}
                    </span>
                  </div>
                </div>

                <div className="mt-6 grid gap-6 border-t border-[#ddd4c7] pt-6 md:grid-cols-2 dark:border-[#334155]/75">
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4c5568] dark:text-[#cbd5e1]">
                      Relevant Coursework
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {entry.coursework.map((course) => (
                        <Badge key={course} variant="outline">
                          {course}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4c5568] dark:text-[#cbd5e1]">
                      Academic Projects
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm text-[#1f2a44] dark:text-[#cbd5e1]">
                      {entry.academicProjects.map((proj, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b46a55]" />
                          <span>{proj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
