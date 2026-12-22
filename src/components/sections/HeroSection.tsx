"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { profileData as defaultProfileData } from "@/data/profile";
import type { ProfileData } from "@/types";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

export function HeroSection({ profileData = defaultProfileData }: { profileData?: ProfileData }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const reduced = useReducedMotionSafe();

  const initials =
    profileData.name
      .replace(/[^A-Za-z ]/g, "")
      .trim()
      .split(/\s+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "FT";

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profileData.roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [reduced]);

  return (
    <section
      id="home"
      className="scroll-mt-20 border-b border-[#c7b8a6]/75 bg-white py-20 sm:py-28 lg:py-32 dark:border-[#334155]/75 dark:bg-[#020617]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c7b8a6]/75 bg-[#f2efe8] px-3 py-1 text-xs font-medium text-[#b46a55] dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#cbd5e1]">
            <span className="h-2 w-2 rounded-full bg-[#b46a55]" />
            <span>{profileData.statusBadge}</span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[#c7b8a6]/75 bg-[#f2efe8] shadow-sm sm:h-20 sm:w-20 dark:border-[#334155] dark:bg-[#1e293b]/80">
              {profileData.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={profileData.avatarUrl}
                  alt={profileData.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-mono text-lg font-semibold text-[#b46a55] dark:text-[#94a3b8]">
                  {initials}
                </div>
              )}
            </div>
            <div>
              <p className="text-2xl font-bold tracking-tight text-[#0b1320] sm:text-3xl dark:text-[#f1f5f9]">
                {profileData.name}
              </p>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#b46a55] dark:text-[#94a3b8]">
                {profileData.identity}
              </p>
            </div>
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#0b1320] sm:text-5xl sm:leading-[1.12] dark:text-[#f1f5f9]">
            {profileData.headline}
          </h1>

          <div className="mt-5 flex h-7 items-center gap-2 text-sm font-medium text-[#b46a55] dark:text-[#94a3b8]">
            <Sparkles className="h-4 w-4 shrink-0" />
            <AnimatePresence mode="wait">
              <motion.span
                key={profileData.roles[roleIndex]}
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="font-mono text-xs sm:text-sm"
              >
                {profileData.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#1f2a44] sm:text-lg dark:text-[#cbd5e1]">
            {profileData.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0b1320] px-5 py-2.5 text-sm font-medium text-[#f2efe8] transition-colors hover:bg-[#1f2a44] dark:bg-[#b46a55] dark:text-[#f8fafc] dark:hover:bg-[#9c5643]"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[#c7b8a6]/75 bg-white px-5 py-2.5 text-sm font-medium text-[#0b1320] transition-colors hover:bg-[#f2efe8] dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
            >
              Let&apos;s Connect
            </a>
          </div>

          <div className="mt-8 flex items-center gap-5 border-t border-[#ddd4c7] pt-6 dark:border-[#334155]/75">
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1f2a44] transition-colors hover:text-[#0b1320] dark:text-[#cbd5e1] dark:hover:text-[#f1f5f9]"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1f2a44] transition-colors hover:text-[#0b1320] dark:text-[#cbd5e1] dark:hover:text-[#f1f5f9]"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href={`mailto:${profileData.socials.email}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1f2a44] transition-colors hover:text-[#0b1320] dark:text-[#cbd5e1] dark:hover:text-[#f1f5f9]"
            >
              <Mail className="h-4 w-4" /> Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
