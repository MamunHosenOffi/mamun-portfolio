import React from "react";
import { Compass } from "lucide-react";
import { profileData as defaultProfileData } from "@/data/profile";
import type { ProfileData } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";

export function ExploringSection({ profileData = defaultProfileData }: { profileData?: ProfileData }) {
  return (
    <section
      id="exploring"
      className="border-b border-[#c7b8a6]/75 bg-white py-20 sm:py-24 dark:border-[#334155]/75 dark:bg-[#020617]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="06 / Active Focus"
          title="What I'm Exploring Right Now"
          description="Current learning tracks and hands-on technical experiments—maintained via a single centralized content file."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profileData.exploring.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-[#c7b8a6]/75 bg-[#f2efe8] p-6 dark:border-[#334155] dark:bg-[#0f172a]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#b46a55] dark:text-[#94a3b8]">
                    <Compass className="h-4 w-4" />
                    <span className="font-mono">{item.focus}</span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-[#0b1320] dark:text-[#f1f5f9]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1f2a44] dark:text-[#cbd5e1]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
