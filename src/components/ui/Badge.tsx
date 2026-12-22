import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "outline";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium transition-colors",
        variant === "default" &&
          "bg-[#e8e1d6] text-[#1f2a44] dark:bg-[#1e293b]/80 dark:text-[#cbd5e1]",
        variant === "accent" &&
          "bg-[#e8e1d6] text-[#b46a55] dark:bg-[#1e293b] dark:text-[#cbd5e1]",
        variant === "outline" &&
          "border border-[#c7b8a6]/75 text-[#1f2a44] dark:border-[#334155] dark:text-[#cbd5e1]",
        className
      )}
    >
      {children}
    </span>
  );
}
