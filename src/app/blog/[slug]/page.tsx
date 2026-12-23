import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Clock } from "lucide-react";
import { readPortfolioBundle } from "@/lib/portfolio-store";
import { Badge } from "@/components/ui/Badge";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { blog } = await readPortfolioBundle();
  const article = blog.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.seo?.title || article.title,
    description: article.seo?.description || article.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { blog } = await readPortfolioBundle();
  const article = blog.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Link
        href="/#blog"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1f2a44] transition-colors hover:text-[#0b1320] dark:text-[#cbd5e1] dark:hover:text-[#f1f5f9]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Blog
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Badge variant="accent">{article.category}</Badge>
        <span className="font-mono text-xs text-[#4c5568] dark:text-[#cbd5e1]">
          {article.publishedAt}
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-xs text-[#4c5568] dark:text-[#cbd5e1]">
          <Clock className="h-3 w-3" /> {article.readingTime}
        </span>
      </div>

      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#0b1320] dark:text-[#f1f5f9]">
        {article.title}
      </h1>

      <div className="mt-8 space-y-5 text-base leading-relaxed text-[#1f2a44] dark:text-[#cbd5e1]">
        {article.content.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}