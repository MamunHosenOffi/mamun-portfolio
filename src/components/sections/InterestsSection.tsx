import React from "react";
import { BarChart3, Brain, Cpu, FlaskConical, Workflow } from "lucide-react";
import { interestAreas as defaultInterestAreas } from "@/data/profile";
import type { InterestArea } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";

const ICON_MAP = {
  cpu: Cpu,
  workflow: Workflow,
  brain: Brain,
  flask: FlaskConical,
  "bar-chart": BarChart3,
};

export function InterestsSection({ interestAreas = defaultInterestAreas }: { interestAreas?: InterestArea[] }) {
  return (
    <section
      id="interests"
      className="border-b border-[#c7b8a6]/75 bg-white py-20 sm:py-24 dark:border-[#334155]/75 dark:bg-[#020617]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 / Areas of Interest"
          title="Core Domains of Exploration"
          description="Five interconnected areas where software engineering meets artificial intelligence, automation, and data-driven inquiry."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {interestAreas.map((area, idx) => {
            const Icon = ICON_MAP[area.icon];
            return (
              <Reveal key={area.id} delay={idx * 0.04}>
                <div className="flex h-full flex-col justify-between rounded-xl border border-[#c7b8a6]/75 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b46a55] hover:shadow-sm dark:border-[#334155] dark:bg-[#0f172a] dark:hover:border-[#64748b]">
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#c7b8a6]/75 bg-[#f2efe8] text-[#b46a55] dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#94a3b8]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-[#0b1320] dark:text-[#f1f5f9]">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#1f2a44] dark:text-[#cbd5e1]">
                      {area.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {area.concepts.map((concept) => (
                      <Badge key={concept} variant="outline">
                        {concept}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
