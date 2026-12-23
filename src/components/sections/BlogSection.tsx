"use client";

import React, { useMemo, useState } from "react";
import { blogArticles as defaultBlogArticles } from "@/data/blog";
import type { BlogArticle } from "@/types";
import { BlogCategory } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { cn } from "@/lib/utils";

const BLOG_CATEGORIES: BlogCategory[] = [
  "All",
  "AI Engineering",
  "Machine Learning",
  "AI Automation",
  "Data Science",
  "Programming",
  "Software Engineering",
  "Research Insights",
];

export function BlogSection({ blogArticles = defaultBlogArticles }: { blogArticles?: BlogArticle[] }) {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>("All");

  const filteredArticles = useMemo(() => {
    if (selectedCategory === "All") return blogArticles;
    return blogArticles.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="blog"
      className="border-b border-[#c7b8a6]/75 bg-white py-20 sm:py-24 dark:border-[#334155]/75 dark:bg-[#020617]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="08 / Blog"
          title="Blog & Technical Articles"
          description="Structured notes on AI Engineering, Machine Learning, automation systems, and Data Science."
        />

        <div
          role="tablist"
          aria-label="Filter articles by topic"
          className="mb-8 flex flex-wrap gap-1.5"
        >
          {BLOG_CATEGORIES.map((category) => {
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

        {filteredArticles.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-3">
            {filteredArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-[#4c5568] dark:border-[#334155] dark:text-[#cbd5e1]">
            No articles published in <span className="font-medium">{selectedCategory}</span> yet. Add entries in{" "}
            <code className="font-mono text-xs">src/data/blog.ts</code>.
          </div>
        )}
      </div>
    </section>
  );
}
