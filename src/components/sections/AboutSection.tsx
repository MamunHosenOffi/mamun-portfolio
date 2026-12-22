import React from "react";
import { profileData as defaultProfileData } from "@/data/profile";
import type { ProfileData } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function AboutSection({ profileData = defaultProfileData }: { profileData?: ProfileData }) {
  const { about } = profileData;

  return (
    <section
      id="about"
      className="border-b border-[#c7b8a6]/75 bg-[#f2efe8] py-20 sm:py-24 dark:border-[#334155]/75 dark:bg-[#0f172a]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 / About"
          title="Engineering Mindset & Intellectual Curiosity"
          description="Building a strong foundation in Computer Science while exploring how intelligent systems reason, automate, and scale."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="space-y-5 text-sm leading-relaxed text-[#1f2a44] sm:text-base dark:text-[#cbd5e1] lg:col-span-7">
            <p>{about.intro}</p>
            <p>{about.academicBackground}</p>
            <p>{about.journey}</p>
            <p>{about.aiAndAutomation}</p>
            <p>{about.researchAndVision}</p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="rounded-xl border border-[#c7b8a6]/75 bg-white p-6 dark:border-[#334155] dark:bg-[#0f172a]">
              <p className="font-mono text-xs uppercase tracking-wider text-[#4c5568] dark:text-[#cbd5e1]">
                Profile Snapshot
              </p>
              <dl className="mt-5 divide-y divide-[#ddd4c7] dark:divide-[#334155]">
                {about.highlights.map((item) => (
                  <div key={item.label} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="text-xs font-medium text-[#4c5568] dark:text-[#cbd5e1]">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#0b1320] dark:text-[#f1f5f9]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
