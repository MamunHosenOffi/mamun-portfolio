"use client";

import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { profileData as defaultProfileData } from "@/data/profile";
import type { ProfileData } from "@/types";

const QUICK_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export function Footer({ profileData = defaultProfileData }: { profileData?: ProfileData }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#c7b8a6]/75 bg-[#e7e2d8] transition-colors dark:border-[#334155]/75 dark:bg-[#0f172a]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md">
            <p className="text-base font-semibold text-[#0b1320] dark:text-[#f1f5f9]">
              {profileData.name}
            </p>
            <p className="mt-1 text-sm font-medium text-[#b46a55] dark:text-[#94a3b8]">
              {profileData.identity}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#1f2a44] dark:text-[#cbd5e1]">
              {profileData.footerStatement}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-4">
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#1f2a44] transition-colors hover:text-slate-900 dark:text-[#cbd5e1] dark:hover:text-[#f1f5f9]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#c7b8a6]/75 bg-white text-[#1f2a44] transition-colors hover:text-slate-900 dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#cbd5e1] dark:hover:text-[#f1f5f9]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profileData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#c7b8a6]/75 bg-white text-[#1f2a44] transition-colors hover:text-slate-900 dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#cbd5e1] dark:hover:text-[#f1f5f9]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profileData.socials.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#c7b8a6]/75 bg-white text-[#1f2a44] transition-colors hover:text-slate-900 dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#cbd5e1] dark:hover:text-[#f1f5f9]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#c7b8a6]/75 pt-6 sm:flex-row sm:items-center dark:border-[#334155]">
          <p className="text-xs text-[#4c5568] dark:text-[#f1f5f9]0">
            &copy; {new Date().getFullYear()} {profileData.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1f2a44] transition-colors hover:text-[#0b1320] dark:text-[#cbd5e1] dark:hover:text-[#f1f5f9]"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
