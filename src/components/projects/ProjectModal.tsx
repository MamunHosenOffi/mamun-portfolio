"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import { ProjectItem } from "@/types";
import { Badge } from "@/components/ui/Badge";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-[#c7b8a6]/75 bg-white p-6 shadow-xl sm:p-8 dark:border-[#334155] dark:bg-[#0f172a]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <Badge variant="accent">{project.category}</Badge>
            <Badge variant="outline">{project.status}</Badge>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-lg p-1.5 text-[#4c5568] transition-colors hover:bg-[#e5dfd3] hover:text-slate-900 dark:text-[#cbd5e1] dark:hover:bg-[#1e293b] dark:hover:text-[#f1f5f9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h3
          id="project-modal-title"
          className="mt-4 text-xl font-semibold tracking-tight text-[#0b1320] dark:text-[#f1f5f9]"
        >
          {project.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#1f2a44] dark:text-[#cbd5e1]">
          {project.fullDescription}
        </p>

        <div className="mt-5">
          <p className="text-xs font-medium uppercase tracking-wider text-[#4c5568] dark:text-[#cbd5e1]">
            Key Architecture &amp; Scope
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#1f2a44] dark:text-[#cbd5e1]">
            {project.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b46a55]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#c7b8a6]/75 pt-5 dark:border-[#334155]">
          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#c7b8a6]/75 px-3 py-1.5 text-xs font-medium text-[#1f2a44] transition-colors hover:bg-[#e5dfd3] dark:border-[#334155] dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
            >
              <Github className="h-3.5 w-3.5" /> Repository
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#c7b8a6]/75 px-3 py-1.5 text-xs font-medium text-[#1f2a44] transition-colors hover:bg-[#e5dfd3] dark:border-[#334155] dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Live Demo
            </a>
          </div>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 rounded-lg bg-[#1f2a44] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-teal-700"
          >
            Full Case Study <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
