import React from "react";
import { skillCategories as defaultSkillCategories } from "@/data/skills";
import type { SkillCategory } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function SkillsSection({ skillCategories = defaultSkillCategories }: { skillCategories?: SkillCategory[] }) {
  return (
    <section
      id="skills"
      className="border-b border-[#c7b8a6]/75 bg-[#f2efe8] py-20 sm:py-24 dark:border-[#334155]/75 dark:bg-[#0f172a]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 / Technical Skills"
          title="Technologies & Conceptual Toolkit"
          description="Organized by domain without arbitrary proficiency percentages—focused on real engineering capability and active study."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 0.04}>
              <div className="h-full rounded-xl border border-[#c7b8a6]/75 bg-white p-6 dark:border-[#334155] dark:bg-[#0f172a]">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#b46a55] dark:text-[#94a3b8]">
                  {group.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-[#c7b8a6]/75 bg-[#f2efe8] px-2.5 py-1 text-xs font-medium text-[#0b1320] dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#cbd5e1]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
