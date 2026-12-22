import React from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { BlogArticle } from "@/types";
import { Badge } from "@/components/ui/Badge";

export function ArticleCard({ article }: { article: BlogArticle }) {
  return (
    <article className="group flex flex-col justify-between rounded-xl border border-[#c7b8a6]/75 bg-white p-6 transition-all duration-200 hover:border-[#b46a55] hover:shadow-sm dark:border-[#334155] dark:bg-[#0f172a] dark:hover:border-[#64748b]">
      <div>
        <div className="flex items-center justify-between gap-2">
          <Badge variant="accent">{article.category}</Badge>
          <span className="inline-flex items-center gap-1 font-mono text-xs text-[#4c5568] dark:text-[#cbd5e1]">
            <Clock className="h-3 w-3" /> {article.readingTime}
          </span>
        </div>

        <h3 className="mt-4 text-base font-semibold leading-snug tracking-tight text-[#0b1320] transition-colors group-hover:text-teal-700 dark:text-[#f1f5f9] dark:group-hover:text-teal-400">
          <Link href={`/blog/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#1f2a44] dark:text-[#cbd5e1]">
          {article.excerpt}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#ddd4c7] pt-4 dark:border-[#334155]/75">
        <span className="font-mono text-xs text-[#4c5568] dark:text-[#cbd5e1]">
          {article.publishedAt}
        </span>
        <Link
          href={`/blog/${article.slug}`}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#b46a55] transition-colors hover:text-[#0b1320] dark:text-[#94a3b8] dark:hover:text-[#f1f5f9]"
        >
          Read note <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
