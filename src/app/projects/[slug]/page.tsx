import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { readPortfolioBundle } from "@/lib/portfolio-store";
import { Badge } from "@/components/ui/Badge";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { projects } = await readPortfolioBundle();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.name,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { projects } = await readPortfolioBundle();
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1f2a44] transition-colors hover:text-[#0b1320] dark:text-[#cbd5e1] dark:hover:text-[#f1f5f9]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Projects
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Badge variant="accent">{project.category}</Badge>
        <Badge variant="outline">{project.status}</Badge>
      </div>

      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#0b1320] dark:text-[#f1f5f9]">
        {project.name}
      </h1>

      <p className="mt-4 text-base leading-relaxed text-[#1f2a44] dark:text-[#cbd5e1]">
        {project.fullDescription}
      </p>

      <div className="mt-8 rounded-xl border border-[#c7b8a6]/75 bg-[#f2efe8] p-6 dark:border-[#334155] dark:bg-[#0f172a]">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4c5568] dark:text-[#cbd5e1]">
          Architecture &amp; Key Highlights
        </h2>
        <ul className="mt-4 space-y-2.5 text-sm text-[#1f2a44] dark:text-[#cbd5e1]">
          {project.highlights.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b46a55]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4c5568] dark:text-[#cbd5e1]">
          Technologies Used
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3 border-t border-[#c7b8a6]/75 pt-6 dark:border-[#334155]">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-[#c7b8a6]/75 bg-white px-4 py-2 text-sm font-medium text-[#0b1320] transition-colors hover:bg-[#e5dfd3] dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
        >
          <Github className="h-4 w-4" /> GitHub Repository
        </a>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-[#1f2a44] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#b46a55]"
        >
          <ExternalLink className="h-4 w-4" /> Live Demo
        </a>
      </div>
    </div>
  );
}