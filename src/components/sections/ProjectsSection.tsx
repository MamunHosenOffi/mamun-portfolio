"use client";

import React, { useMemo, useState } from "react";
import { projectsData as defaultProjectsData } from "@/data/projects";
import type { ProjectItem } from "@/types";
import { ProjectCategory, ProjectItem } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { cn } from "@/lib/utils";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "AI/ML",
  "Automation",
  "Data Science",
  "Software Development",
];

export function ProjectsSection({ projectsData = defaultProjectsData }: { projectsData?: ProjectItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projectsData;
    return projectsData.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      className="border-b border-[#c7b8a6]/75 bg-white py-20 sm:py-24 dark:border-[#334155]/75 dark:bg-[#020617]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="04 / Featured Projects"
            title="Selected Engineering & AI Builds"
            description="Clearly labeled placeholder projects ready to be replaced with your real repositories, demos, and case studies."
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-10 flex flex-wrap gap-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "bg-[#0b1320] text-white dark:bg-[#b46a55] dark:text-[#f8fafc]"
                      : "border border-[#c7b8a6]/75 bg-white text-[#1f2a44] hover:bg-[#e5dfd3] dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onSelect={setActiveProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
