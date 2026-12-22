"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { ProjectItem } from "@/types";
import { Badge } from "@/components/ui/Badge";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-xl border border-[#c7b8a6]/75 bg-white p-6 transition-all duration-200 hover:border-[#b46a55] hover:shadow-sm dark:border-[#334155] dark:bg-[#0f172a] dark:hover:border-[#64748b]">
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <Badge variant="accent">{project.category}</Badge>
          <span className="font-mono text-[11px] text-[#4c5568] dark:text-[#cbd5e1]">
            {project.status}
          </span>
        </div>

        <div className="mb-4 flex h-32 items-center justify-center rounded-lg border border-[#ddd4c7] bg-[#ebe6dc] dark:border-[#334155]/75 dark:bg-[#1e293b]/60">
          <div className="text-center">
            <span className="font-mono text-xs text-[#6a707e] dark:text-[#f1f5f9]0">
              {project.isPlaceholder ? "PROJECT PREVIEW PLACEHOLDER" : "SYSTEM PREVIEW"}
            </span>
          </div>
        </div>

        <h3 className="text-lg font-semibold tracking-tight text-[#0b1320] transition-colors group-hover:text-teal-700 dark:text-[#f1f5f9] dark:group-hover:text-teal-400">
          {project.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#1f2a44] dark:text-[#cbd5e1]">
          {project.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="outline">
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#ddd4c7] pt-4 dark:border-[#334155]/75">
        <div className="flex items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} GitHub repository`}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#1f2a44] transition-colors hover:text-slate-900 dark:text-[#cbd5e1] dark:hover:text-[#f1f5f9]"
          >
            <Github className="h-3.5 w-3.5" /> Code
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} live demo`}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#1f2a44] transition-colors hover:text-slate-900 dark:text-[#cbd5e1] dark:hover:text-[#f1f5f9]"
          >
            <ExternalLink className="h-3.5 w-3.5" /> Demo
          </a>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-xs font-medium text-[#b46a55] transition-colors hover:text-[#0b1320] dark:text-[#94a3b8] dark:hover:text-[#f1f5f9]"
          >
            Quick View
          </button>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-0.5 text-xs font-medium text-[#1f2a44] transition-colors hover:text-slate-900 dark:text-[#cbd5e1] dark:hover:text-slate-50"
          >
            Details <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
