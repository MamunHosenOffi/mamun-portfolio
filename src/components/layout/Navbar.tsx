"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Lock, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "@/components/ui/ThemeProvider";
import { useActiveSection } from "@/hooks/useActiveSection";
import { profileData as defaultProfileData } from "@/data/profile";
import type { ProfileData } from "@/types";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "interests", label: "Interests" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "education", label: "Education" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

export function Navbar({ profileData = defaultProfileData }: { profileData?: ProfileData }) {
  const { theme, toggleTheme, mounted } = useTheme();
  const activeId = useActiveSection(NAV_ITEMS.map((item) => item.id));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#c7b8a6]/75 bg-[#f2efe8]/92 backdrop-blur-md transition-colors duration-200 dark:border-[#334155]/75 dark:bg-[#020617]/90">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("home");
            }}
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#0b1320] dark:text-[#f1f5f9]"
          >

            <span className="max-w-[160px] truncate sm:max-w-none">{profileData.name}</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={cn(
                    "rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                    isActive
                      ? "bg-[#e8e1d6] text-[#b46a55] dark:bg-[#1e293b] dark:text-[#94a3b8]"
                      : "text-[#1f2a44] hover:bg-[#e5dfd3] hover:text-slate-900 dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]/80 dark:hover:text-[#f1f5f9]"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#c7b8a6]/75 bg-white px-2.5 py-1.5 text-xs font-medium text-[#1f2a44] transition-colors hover:bg-[#e5dfd3] dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
            >
              <Lock className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Owner Login</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={mounted && theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#c7b8a6]/75 bg-white text-[#1f2a44] transition-colors hover:bg-[#e5dfd3] dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
            >
              {mounted && theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation drawer"
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#c7b8a6]/75 bg-white text-[#1f2a44] transition-colors hover:bg-[#e5dfd3] lg:hidden dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile navigation drawer"
              className="fixed inset-y-0 right-0 z-50 flex w-72 max-w-[82vw] flex-col justify-between border-l border-[#c7b8a6]/75 bg-white p-6 shadow-2xl lg:hidden dark:border-[#334155] dark:bg-[#020617]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#c7b8a6]/75 pb-4 dark:border-[#334155]">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4c5568] dark:text-[#cbd5e1]">
                    Navigation
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation drawer"
                    className="rounded-lg p-1.5 text-[#4c5568] hover:bg-[#e5dfd3] dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <nav className="mt-4 flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className={cn(
                          "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          isActive
                            ? "bg-[#e8e1d6] text-[#b46a55] dark:bg-[#1e293b] dark:text-[#94a3b8]"
                            : "text-[#1f2a44] hover:bg-[#e5dfd3] dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
                        )}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </nav>
              </div>
              <div className="border-t border-[#c7b8a6]/75 pt-4 dark:border-[#334155]">
                <p className="font-mono text-[11px] text-[#4c5568] dark:text-[#cbd5e1]">
                  {profileData.identity}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
