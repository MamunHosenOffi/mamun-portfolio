import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#b46a55] dark:text-[#94a3b8]">
        {eyebrow}
      </p>
      <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#0b1320] dark:text-[#f1f5f9] sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[#1f2a44] dark:text-[#cbd5e1]">
          {description}
        </p>
      )}
    </div>
  );
}
