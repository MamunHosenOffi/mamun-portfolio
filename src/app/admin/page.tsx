"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { PortfolioBundle } from "@/lib/portfolio-store";
import type { BlogCategory, ProjectCategory, ResearchItem } from "@/types";

type AdminTab =
  | "profile"
  | "skills"
  | "focus"
  | "projects"
  | "research"
  | "education"
  | "blog"
  | "password";

const TAB_LABELS: { id: AdminTab; label: string }[] = [
  { id: "profile", label: "Profile" },
  { id: "skills", label: "Skills" },
  { id: "focus", label: "Active Focus" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "education", label: "Education" },
  { id: "blog", label: "Blog" },
  { id: "password", label: "Password" },
];

const PROJECT_CATEGORIES: Exclude<ProjectCategory, "All">[] = [
  "AI/ML",
  "Automation",
  "Data Science",
  "Software Development",
];

const PROJECT_STATUSES = [
  "Placeholder",
  "In Progress",
  "Completed",
  "Research Prototype",
] as const;

const RESEARCH_TYPES: ResearchItem["type"][] = [
  "Interest",
  "Experiment",
  "Technical Note",
  "Publication",
];

const BLOG_CATEGORIES: Exclude<BlogCategory, "All">[] = [
  "AI Engineering",
  "Machine Learning",
  "AI Automation",
  "Data Science",
  "Programming",
  "Software Engineering",
  "Research Insights",
];

const inputClass =
  "mt-1 w-full rounded-lg border border-[#c7b8a6]/75 bg-[#f2efe8] px-3 py-2 text-sm text-[#0b1320] outline-none focus:border-[#b46a55] dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#f1f5f9]";

const labelClass =
  "block text-xs font-medium text-[#1f2a44] dark:text-[#cbd5e1]";

function syncFocusTagsIntoSkills(bundle: PortfolioBundle): {
  next: PortfolioBundle;
  addedCount: number;
} {
  const existing = new Set<string>();
  bundle.skills.forEach((cat) =>
    cat.items.forEach((item) => existing.add(item.trim().toLowerCase()))
  );

  const newTags: string[] = [];
  bundle.profile.exploring.forEach((card) => {
    card.tags.forEach((rawTag) => {
      const tag = rawTag.trim();
      if (!tag) return;
      const key = tag.toLowerCase();
      if (!existing.has(key)) {
        existing.add(key);
        newTags.push(tag);
      }
    });
  });

  if (newTags.length === 0) {
    return { next: bundle, addedCount: 0 };
  }

  const nextSkills = [...bundle.skills];
  const syncIdx = nextSkills.findIndex(
    (c) =>
      c.id === "active-focus-sync" ||
      c.category.toLowerCase().includes("currently exploring")
  );

  if (syncIdx >= 0) {
    nextSkills[syncIdx] = {
      ...nextSkills[syncIdx],
      items: [...nextSkills[syncIdx].items, ...newTags],
    };
  } else {
    nextSkills.push({
      id: "active-focus-sync",
      category: "Currently Exploring (Synced)",
      items: newTags,
    });
  }

  return {
    next: { ...bundle, skills: nextSkills },
    addedCount: newTags.length,
  };
}
function splitCsv(value: string): string[] {
  return value.split(",").map((s) => s.replace(/^\s+/, ""));
}

function splitLines(value: string): string[] {
  return value.split("\n");
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [configured, setConfigured] = useState(true);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [bundle, setBundle] = useState<PortfolioBundle | null>(null);
  const [tab, setTab] = useState<AdminTab>("profile");
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwSaving, setPwSaving] = useState(false);
  const [pwMessage, setPwMessage] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    async function init() {
      try {
        const sRes = await fetch("/api/auth/session");
        const sData = (await sRes.json()) as {
          authenticated: boolean;
          configured: boolean;
        };
        setAuthenticated(sData.authenticated);
        setConfigured(sData.configured);

        const pRes = await fetch("/api/portfolio");
        const pData = (await pRes.json()) as PortfolioBundle;
        setBundle(pData);
      } catch {
        setAuthError("Unable to reach server API.");
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = (await res.json()) as { ok?: boolean; message?: string };
    if (res.ok && data.ok) {
      setAuthenticated(true);
      setPassword("");
    } else {
      setAuthError(data.message || "Login failed.");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !bundle) return;
    if (file.size > 1_500_000) {
      setStatusMsg("Image too large. Please keep it under 1.5 MB or use an image URL.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setBundle({
          ...bundle,
          profile: { ...bundle.profile, avatarUrl: reader.result },
        });
        setStatusMsg("Profile photo loaded. Click 'Save All Changes' to persist.");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSyncFocusToSkills = () => {
    if (!bundle) return;
    const { next, addedCount } = syncFocusTagsIntoSkills(bundle);
    setBundle(next);
    setStatusMsg(
      addedCount > 0
        ? `Synced ${addedCount} new tag${addedCount === 1 ? "" : "s"} from Active Focus into Skills.`
        : "All Active Focus tags are already present in Skills."
    );
  };
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMessage(null);
    if (newPassword.length < 8) {
      setPwMessage({ ok: false, text: "New password must be at least 8 characters long." });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwMessage({ ok: false, text: "New password and confirm password do not match." });
      return;
    }
    setPwSaving(true);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      setPwMessage({
        ok: Boolean(res.ok && data.ok),
        text: data.message || (res.ok ? "Password updated." : "Could not update password."),
      });
      if (res.ok && data.ok) {
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      }
    } catch {
      setPwMessage({ ok: false, text: "Network error updating password." });
    } finally {
      setPwSaving(false);
    }
  };

  const handleSave = async () => {

    if (!bundle) return;
    setSaving(true);
    setStatusMsg(null);
    const { next, addedCount } = syncFocusTagsIntoSkills(bundle);
    setBundle(next);
    try {
      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      const baseMsg = data.message || (res.ok ? "Saved." : "Save failed.");
      setStatusMsg(
        res.ok && addedCount > 0
          ? `${baseMsg} Also synced ${addedCount} new Active Focus tag${addedCount === 1 ? "" : "s"} into Skills.`
          : baseMsg
      );
    } catch {
      setStatusMsg("Network error saving portfolio.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-sm text-[#4c5568] dark:text-[#cbd5e1]">
        Loading Owner Studio...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md px-4 py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4c5568] hover:text-[#0b1320] dark:text-[#cbd5e1] dark:hover:text-[#f1f5f9]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
        </Link>

        <div className="mt-6 rounded-2xl border border-[#c7b8a6]/75 bg-white p-8 dark:border-[#334155] dark:bg-[#0f172a]">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e8e1d6] text-[#b46a55] dark:bg-[#1e293b] dark:text-[#94a3b8]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-xl font-semibold text-[#0b1320] dark:text-[#f1f5f9]">
            Owner Studio Login
          </h1>
          <p className="mt-1.5 text-sm text-[#1f2a44] dark:text-[#cbd5e1]">
            Sign in with your <code className="font-mono text-xs">ADMIN_PASSWORD</code> to manage every section of your portfolio.
          </p>

          {!configured && (
            <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300">
              Set <code className="font-mono">ADMIN_PASSWORD</code> and{" "}
              <code className="font-mono">AUTH_SECRET</code> in{" "}
              <code className="font-mono">.env.local</code> before signing in.
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-password" className={labelClass}>
                Owner Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
              />
            </div>

            {authError && (
              <p className="text-xs text-rose-600 dark:text-rose-400">
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-[#0b1320] px-4 py-2 text-sm font-medium text-white hover:bg-[#1f2a44] dark:bg-[#b46a55] dark:text-[#f8fafc] dark:hover:bg-[#9c5643]"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (!bundle) return null;

  const initials =
    bundle.profile.name
      .replace(/[^A-Za-z ]/g, "")
      .trim()
      .split(/\s+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "FT";

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#c7b8a6]/75 pb-6 dark:border-[#334155]">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4c5568] hover:text-[#0b1320] dark:text-[#cbd5e1] dark:hover:text-[#f1f5f9]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> View Live Site
          </Link>
          <h1 className="mt-2 text-2xl font-semibold text-[#0b1320] dark:text-[#f1f5f9]">
            Portfolio Owner Studio
          </h1>
          <p className="mt-1 text-xs text-[#4c5568] dark:text-[#94a3b8]">
            Manage Profile, Skills, Active Focus, Projects, Research, Education, and Blog.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1f2a44] px-4 py-2 text-xs font-medium text-white hover:bg-[#b46a55] disabled:opacity-60"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Saving..." : "Save All Changes"}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#c7b8a6]/75 px-3 py-2 text-xs font-medium text-[#1f2a44] hover:bg-[#e5dfd3] dark:border-[#334155] dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        {TAB_LABELS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              tab === t.id
                ? "bg-[#0b1320] text-white dark:bg-[#b46a55] dark:text-[#f8fafc]"
                : "border border-[#c7b8a6]/75 bg-white text-[#1f2a44] hover:bg-[#f2efe8] dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-[#c7b8a6]/75 bg-white p-6 dark:border-[#334155] dark:bg-[#0f172a]">
        {tab === "profile" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4 rounded-xl border border-[#c7b8a6]/60 bg-[#f2efe8]/60 p-4 dark:border-[#334155] dark:bg-[#1e293b]/40">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[#c7b8a6]/75 bg-[#f2efe8] dark:border-[#334155] dark:bg-[#0f172a]">
                {bundle.profile.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={bundle.profile.avatarUrl}
                    alt={bundle.profile.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-mono text-lg font-semibold text-[#b46a55] dark:text-[#94a3b8]">
                    {initials}
                  </div>
                )}
              </div>
              <div className="min-w-[220px] flex-1">
                <label className={labelClass}>Profile Photo URL</label>
                <input
                  placeholder="https://example.com/your-photo.jpg"
                  value={bundle.profile.avatarUrl || ""}
                  onChange={(e) =>
                    setBundle({
                      ...bundle,
                      profile: { ...bundle.profile, avatarUrl: e.target.value },
                    })
                  }
                  className={inputClass}
                />
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#c7b8a6]/75 bg-white px-3 py-1.5 text-xs font-medium text-[#1f2a44] hover:bg-[#e5dfd3] dark:border-[#334155] dark:bg-[#0f172a] dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]">
                    <Upload className="h-3.5 w-3.5" />
                    Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                  </label>
                  {bundle.profile.avatarUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setBundle({
                          ...bundle,
                          profile: { ...bundle.profile, avatarUrl: "" },
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-[#c7b8a6]/75 px-2.5 py-1.5 text-xs text-rose-600 hover:bg-rose-50 dark:border-[#334155] dark:text-rose-400 dark:hover:bg-rose-950/30"
                    >
                      <X className="h-3.5 w-3.5" /> Remove
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Name</label>
                <input
                  value={bundle.profile.name}
                  onChange={(e) =>
                    setBundle({
                      ...bundle,
                      profile: { ...bundle.profile, name: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Professional Identity</label>
                <input
                  value={bundle.profile.identity}
                  onChange={(e) =>
                    setBundle({
                      ...bundle,
                      profile: { ...bundle.profile, identity: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Hero Headline</label>
                <input
                  value={bundle.profile.headline}
                  onChange={(e) =>
                    setBundle({
                      ...bundle,
                      profile: { ...bundle.profile, headline: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Hero Description</label>
                <textarea
                  rows={3}
                  value={bundle.profile.description}
                  onChange={(e) =>
                    setBundle({
                      ...bundle,
                      profile: {
                        ...bundle.profile,
                        description: e.target.value,
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Status Badge</label>
                <input
                  value={bundle.profile.statusBadge}
                  onChange={(e) =>
                    setBundle({
                      ...bundle,
                      profile: {
                        ...bundle.profile,
                        statusBadge: e.target.value,
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Location</label>
                <input
                  value={bundle.profile.location}
                  onChange={(e) =>
                    setBundle({
                      ...bundle,
                      profile: { ...bundle.profile, location: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input
                  value={bundle.profile.socials.email}
                  onChange={(e) =>
                    setBundle({
                      ...bundle,
                      profile: {
                        ...bundle.profile,
                        socials: {
                          ...bundle.profile.socials,
                          email: e.target.value,
                        },
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>GitHub URL</label>
                <input
                  value={bundle.profile.socials.github}
                  onChange={(e) =>
                    setBundle({
                      ...bundle,
                      profile: {
                        ...bundle.profile,
                        socials: {
                          ...bundle.profile.socials,
                          github: e.target.value,
                        },
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>LinkedIn URL</label>
                <input
                  value={bundle.profile.socials.linkedin}
                  onChange={(e) =>
                    setBundle({
                      ...bundle,
                      profile: {
                        ...bundle.profile,
                        socials: {
                          ...bundle.profile.socials,
                          linkedin: e.target.value,
                        },
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Footer Statement</label>
                <input
                  value={bundle.profile.footerStatement}
                  onChange={(e) =>
                    setBundle({
                      ...bundle,
                      profile: {
                        ...bundle.profile,
                        footerStatement: e.target.value,
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>
         
          <div className="space-y-4 border-t border-[#c7b8a6]/60 pt-6 dark:border-[#334155]">
              <h2 className="text-sm font-semibold text-[#0b1320] dark:text-[#f1f5f9]">
                About Section &amp; Profile Snapshot
              </h2>
              <div>
                <label className={labelClass}>About Intro</label>
                <textarea
                  rows={3}
                  value={bundle.profile.about.intro}
                  onChange={(e) =>
                    setBundle({
                      ...bundle,
                      profile: {
                        ...bundle.profile,
                        about: { ...bundle.profile.about, intro: e.target.value },
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Academic Background</label>
                <textarea
                  rows={3}
                  value={bundle.profile.about.academicBackground}
                  onChange={(e) =>
                    setBundle({
                      ...bundle,
                      profile: {
                        ...bundle.profile,
                        about: { ...bundle.profile.about, academicBackground: e.target.value },
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Journey</label>
                <textarea
                  rows={3}
                  value={bundle.profile.about.journey}
                  onChange={(e) =>
                    setBundle({
                      ...bundle,
                      profile: {
                        ...bundle.profile,
                        about: { ...bundle.profile.about, journey: e.target.value },
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>AI &amp; Automation</label>
                <textarea
                  rows={3}
                  value={bundle.profile.about.aiAndAutomation}
                  onChange={(e) =>
                    setBundle({
                      ...bundle,
                      profile: {
                        ...bundle.profile,
                        about: { ...bundle.profile.about, aiAndAutomation: e.target.value },
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Research &amp; Vision</label>
                <textarea
                  rows={3}
                  value={bundle.profile.about.researchAndVision}
                  onChange={(e) =>
                    setBundle({
                      ...bundle,
                      profile: {
                        ...bundle.profile,
                        about: { ...bundle.profile.about, researchAndVision: e.target.value },
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {bundle.profile.about.highlights.map((h, idx) => (
                  <div key={idx}>
                    <label className={labelClass}>{h.label}</label>
                    <input
                      value={h.value}
                      onChange={(e) => {
                        const next = [...bundle.profile.about.highlights];
                        next[idx] = { ...h, value: e.target.value };
                        setBundle({
                          ...bundle,
                          profile: {
                            ...bundle.profile,
                            about: { ...bundle.profile.about, highlights: next },
                          },
                        });
                      }}
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>
            </div>
            </div>
        )}
        
        {tab === "skills" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-[#4c5568] dark:text-[#94a3b8]">
                Manage Technical Skills categories (comma-separated items). No fake percentages.
              </p>
              <button
                type="button"
                onClick={() =>
                  setBundle({
                    ...bundle,
                    skills: [
                      ...bundle.skills,
                      {
                        id: `skill-${Date.now()}`,
                        category: "New Skill Category",
                        items: ["Python", "SQL"],
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#c7b8a6]/75 px-3 py-1.5 text-xs font-medium text-[#1f2a44] hover:bg-[#f2efe8] dark:border-[#334155] dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
              >
                <Plus className="h-3.5 w-3.5" /> Add Category
              </button>
            </div>

            {bundle.skills.map((cat, idx) => (
              <div
                key={cat.id}
                className="rounded-lg border border-[#c7b8a6]/75 p-4 dark:border-[#334155]"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    value={cat.category}
                    onChange={(e) => {
                      const next = [...bundle.skills];
                      next[idx] = { ...cat, category: e.target.value };
                      setBundle({ ...bundle, skills: next });
                    }}
                    className="w-full bg-transparent text-sm font-semibold text-[#0b1320] outline-none dark:text-[#f1f5f9]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setBundle({
                        ...bundle,
                        skills: bundle.skills.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-rose-500 hover:text-rose-600"
                    aria-label="Delete skill category"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <label className={`${labelClass} mt-2`}>
                  Skills (comma-separated)
                </label>
                <input
                  value={cat.items.join(", ")}
                  onChange={(e) => {
                    const next = [...bundle.skills];
                    next[idx] = { ...cat, items: splitCsv(e.target.value) };
                    setBundle({ ...bundle, skills: next });
                  }}
                  className={inputClass}
                />
              </div>
            ))}
          </div>
        )}

        {tab === "focus" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-[#4c5568] dark:text-[#94a3b8]">
                Update 06 / Active Focus. New tags automatically sync into Technical Skills when you sync or save.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSyncFocusToSkills}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#b46a55]/60 bg-[#b46a55]/10 px-3 py-1.5 text-xs font-medium text-[#b46a55] hover:bg-[#b46a55]/20 dark:border-[#64748b] dark:bg-[#1e293b] dark:text-[#cbd5e1]"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Sync Tags to Skills
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setBundle({
                      ...bundle,
                      profile: {
                        ...bundle.profile,
                        exploring: [
                          {
                            id: `focus-${Date.now()}`,
                            title: "New Active Focus",
                            focus: "Core Theme",
                            description:
                              "Describe what you are currently studying or building.",
                            tags: ["AI Engineering"],
                          },
                          ...bundle.profile.exploring,
                        ],
                      },
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#c7b8a6]/75 px-3 py-1.5 text-xs font-medium text-[#1f2a44] hover:bg-[#f2efe8] dark:border-[#334155] dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Focus Card
                </button>
              </div>
            </div>

            {bundle.profile.exploring.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-lg border border-[#c7b8a6]/75 p-4 dark:border-[#334155]"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    value={item.title}
                    onChange={(e) => {
                      const next = [...bundle.profile.exploring];
                      next[idx] = { ...item, title: e.target.value };
                      setBundle({
                        ...bundle,
                        profile: { ...bundle.profile, exploring: next },
                      });
                    }}
                    className="w-full bg-transparent text-sm font-semibold text-[#0b1320] outline-none dark:text-[#f1f5f9]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setBundle({
                        ...bundle,
                        profile: {
                          ...bundle.profile,
                          exploring: bundle.profile.exploring.filter(
                            (_, i) => i !== idx
                          ),
                        },
                      })
                    }
                    className="text-rose-500 hover:text-rose-600"
                    aria-label="Delete focus item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Subtitle / Focus</label>
                    <input
                      value={item.focus}
                      onChange={(e) => {
                        const next = [...bundle.profile.exploring];
                        next[idx] = { ...item, focus: e.target.value };
                        setBundle({
                          ...bundle,
                          profile: { ...bundle.profile, exploring: next },
                        });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>
                      Tags (comma-separated, auto-syncs to Skills)
                    </label>
                    <input
                      value={item.tags.join(", ")}
                      onChange={(e) => {
                        const next = [...bundle.profile.exploring];
                        next[idx] = {
                          ...item,
                          tags: splitCsv(e.target.value),
                        };
                        setBundle({
                          ...bundle,
                          profile: { ...bundle.profile, exploring: next },
                        });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Description</label>
                    <textarea
                      rows={2}
                      value={item.description}
                      onChange={(e) => {
                        const next = [...bundle.profile.exploring];
                        next[idx] = { ...item, description: e.target.value };
                        setBundle({
                          ...bundle,
                          profile: { ...bundle.profile, exploring: next },
                        });
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "projects" && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() =>
                setBundle({
                  ...bundle,
                  projects: [
                    {
                      slug: `project-${Date.now()}`,
                      name: "New Project",
                      shortDescription: "Brief summary of the project.",
                      fullDescription:
                        "Detailed description of the architecture and goals.",
                      category: "AI/ML",
                      technologies: ["Python", "TypeScript"],
                      status: "In Progress",
                      githubUrl: "https://github.com/your-username/repo",
                      liveUrl: "https://example.com",
                      highlights: ["Key highlight 1"],
                    },
                    ...bundle.projects,
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#c7b8a6]/75 px-3 py-1.5 text-xs font-medium text-[#1f2a44] hover:bg-[#f2efe8] dark:border-[#334155] dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Project
            </button>

            {bundle.projects.map((proj, idx) => (
              <div
                key={proj.slug}
                className="rounded-lg border border-[#c7b8a6]/75 p-4 dark:border-[#334155]"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    value={proj.name}
                    onChange={(e) => {
                      const next = [...bundle.projects];
                      next[idx] = { ...proj, name: e.target.value };
                      setBundle({ ...bundle, projects: next });
                    }}
                    className="w-full bg-transparent text-sm font-semibold text-[#0b1320] outline-none dark:text-[#f1f5f9]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setBundle({
                        ...bundle,
                        projects: bundle.projects.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-rose-500 hover:text-rose-600"
                    aria-label="Delete project"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Category</label>
                    <select
                      value={proj.category}
                      onChange={(e) => {
                        const next = [...bundle.projects];
                        next[idx] = {
                          ...proj,
                          category: e.target.value as Exclude<
                            ProjectCategory,
                            "All"
                          >,
                        };
                        setBundle({ ...bundle, projects: next });
                      }}
                      className={inputClass}
                    >
                      {PROJECT_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Status</label>
                    <select
                      value={proj.status}
                      onChange={(e) => {
                        const next = [...bundle.projects];
                        next[idx] = {
                          ...proj,
                          status: e.target
                            .value as (typeof PROJECT_STATUSES)[number],
                        };
                        setBundle({ ...bundle, projects: next });
                      }}
                      className={inputClass}
                    >
                      {PROJECT_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Short Description</label>
                    <textarea
                      rows={2}
                      value={proj.shortDescription}
                      onChange={(e) => {
                        const next = [...bundle.projects];
                        next[idx] = {
                          ...proj,
                          shortDescription: e.target.value,
                        };
                        setBundle({ ...bundle, projects: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Full Description</label>
                    <textarea
                      rows={3}
                      value={proj.fullDescription}
                      onChange={(e) => {
                        const next = [...bundle.projects];
                        next[idx] = {
                          ...proj,
                          fullDescription: e.target.value,
                        };
                        setBundle({ ...bundle, projects: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Technologies (comma-separated)
                    </label>
                    <input
                      value={proj.technologies.join(", ")}
                      onChange={(e) => {
                        const next = [...bundle.projects];
                        next[idx] = {
                          ...proj,
                          technologies: splitCsv(e.target.value),
                        };
                        setBundle({ ...bundle, projects: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>GitHub URL</label>
                    <input
                      value={proj.githubUrl}
                      onChange={(e) => {
                        const next = [...bundle.projects];
                        next[idx] = { ...proj, githubUrl: e.target.value };
                        setBundle({ ...bundle, projects: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Live URL</label>
                    <input
                      value={proj.liveUrl}
                      onChange={(e) => {
                        const next = [...bundle.projects];
                        next[idx] = { ...proj, liveUrl: e.target.value };
                        setBundle({ ...bundle, projects: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Highlights (one per line)
                    </label>
                    <textarea
                      rows={2}
                      value={proj.highlights.join("\n")}
                      onChange={(e) => {
                        const next = [...bundle.projects];
                        next[idx] = {
                          ...proj,
                          highlights: splitLines(e.target.value),
                        };
                        setBundle({ ...bundle, projects: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "research" && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() =>
                setBundle({
                  ...bundle,
                  researchItems: [
                    {
                      id: `res-${Date.now()}`,
                      title: "New Research Note",
                      type: "Technical Note",
                      status: "Drafting",
                      summary:
                        "Summary of the research question or experiment.",
                      tags: ["AI/ML"],
                      venue: "",
                      paperUrl: "",
                      codeUrl: "",
                    },
                    ...bundle.researchItems,
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#c7b8a6]/75 px-3 py-1.5 text-xs font-medium text-[#1f2a44] hover:bg-[#f2efe8] dark:border-[#334155] dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Research Item
            </button>

            {bundle.researchItems.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-lg border border-[#c7b8a6]/75 p-4 dark:border-[#334155]"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    value={item.title}
                    onChange={(e) => {
                      const next = [...bundle.researchItems];
                      next[idx] = { ...item, title: e.target.value };
                      setBundle({ ...bundle, researchItems: next });
                    }}
                    className="w-full bg-transparent text-sm font-semibold text-[#0b1320] outline-none dark:text-[#f1f5f9]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setBundle({
                        ...bundle,
                        researchItems: bundle.researchItems.filter(
                          (_, i) => i !== idx
                        ),
                      })
                    }
                    className="text-rose-500 hover:text-rose-600"
                    aria-label="Delete research item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className={labelClass}>Type</label>
                    <select
                      value={item.type}
                      onChange={(e) => {
                        const next = [...bundle.researchItems];
                        next[idx] = {
                          ...item,
                          type: e.target.value as ResearchItem["type"],
                        };
                        setBundle({ ...bundle, researchItems: next });
                      }}
                      className={inputClass}
                    >
                      {RESEARCH_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Status</label>
                    <input
                      value={item.status}
                      onChange={(e) => {
                        const next = [...bundle.researchItems];
                        next[idx] = { ...item, status: e.target.value };
                        setBundle({ ...bundle, researchItems: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Venue / Year</label>
                    <input
                      placeholder="e.g. IEEE Workshop 2026 / Preprint"
                      value={item.venue || ""}
                      onChange={(e) => {
                        const next = [...bundle.researchItems];
                        next[idx] = { ...item, venue: e.target.value };
                        setBundle({ ...bundle, researchItems: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className={labelClass}>Summary / Abstract</label>
                    <textarea
                      rows={2}
                      value={item.summary}
                      onChange={(e) => {
                        const next = [...bundle.researchItems];
                        next[idx] = { ...item, summary: e.target.value };
                        setBundle({ ...bundle, researchItems: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>
                      Tags (comma-separated)
                    </label>
                    <input
                      value={item.tags.join(", ")}
                      onChange={(e) => {
                        const next = [...bundle.researchItems];
                        next[idx] = { ...item, tags: splitCsv(e.target.value) };
                        setBundle({ ...bundle, researchItems: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Paper / PDF URL</label>
                    <input
                      placeholder="https://arxiv.org/abs/..."
                      value={item.paperUrl || ""}
                      onChange={(e) => {
                        const next = [...bundle.researchItems];
                        next[idx] = { ...item, paperUrl: e.target.value };
                        setBundle({ ...bundle, researchItems: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Code Repository URL</label>
                    <input
                      placeholder="https://github.com/..."
                      value={item.codeUrl || ""}
                      onChange={(e) => {
                        const next = [...bundle.researchItems];
                        next[idx] = { ...item, codeUrl: e.target.value };
                        setBundle({ ...bundle, researchItems: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "education" && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() =>
                setBundle({
                  ...bundle,
                  education: [
                    {
                      id: `edu-${Date.now()}`,
                      degree: "B.Sc. in Computer Science & Engineering",
                      institution: "[Your University Name]",
                      period: "2023 – Present",
                      status: "In Progress",
                      coursework: ["Data Structures", "Algorithms"],
                      academicProjects: ["[Add academic project title]"],
                    },
                    ...bundle.education,
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#c7b8a6]/75 px-3 py-1.5 text-xs font-medium text-[#1f2a44] hover:bg-[#f2efe8] dark:border-[#334155] dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Education Entry
            </button>

            {bundle.education.map((edu, idx) => (
              <div
                key={edu.id}
                className="rounded-lg border border-[#c7b8a6]/75 p-4 dark:border-[#334155]"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    value={edu.degree}
                    onChange={(e) => {
                      const next = [...bundle.education];
                      next[idx] = { ...edu, degree: e.target.value };
                      setBundle({ ...bundle, education: next });
                    }}
                    className="w-full bg-transparent text-sm font-semibold text-[#0b1320] outline-none dark:text-[#f1f5f9]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setBundle({
                        ...bundle,
                        education: bundle.education.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-rose-500 hover:text-rose-600"
                    aria-label="Delete education entry"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Institution</label>
                    <input
                      value={edu.institution}
                      onChange={(e) => {
                        const next = [...bundle.education];
                        next[idx] = { ...edu, institution: e.target.value };
                        setBundle({ ...bundle, education: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Period</label>
                    <input
                      value={edu.period}
                      onChange={(e) => {
                        const next = [...bundle.education];
                        next[idx] = { ...edu, period: e.target.value };
                        setBundle({ ...bundle, education: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Status</label>
                    <input
                      value={edu.status}
                      onChange={(e) => {
                        const next = [...bundle.education];
                        next[idx] = { ...edu, status: e.target.value };
                        setBundle({ ...bundle, education: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Coursework (comma-separated)
                    </label>
                    <input
                      value={edu.coursework.join(", ")}
                      onChange={(e) => {
                        const next = [...bundle.education];
                        next[idx] = {
                          ...edu,
                          coursework: splitCsv(e.target.value),
                        };
                        setBundle({ ...bundle, education: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className={labelClass}>
                      Academic Projects (one per line)
                    </label>
                    <textarea
                      rows={2}
                      value={edu.academicProjects.join("\n")}
                      onChange={(e) => {
                        const next = [...bundle.education];
                        next[idx] = {
                          ...edu,
                          academicProjects: splitLines(e.target.value),
                        };
                        setBundle({ ...bundle, education: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "blog" && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() =>
                setBundle({
                  ...bundle,
                  blog: [
                    {
                      slug: `post-${Date.now()}`,
                      title: "New Blog Article",
                      category: "AI Engineering",
                      publishedAt: new Date().toISOString().slice(0, 10),
                      readingTime: "5 min read",
                      excerpt: "Brief summary of this article.",
                      content: ["Write your opening paragraph here."],
                      seo: {
                        title: "New Blog Article",
                        description: "Brief summary of this article.",
                      },
                    },
                    ...bundle.blog,
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#c7b8a6]/75 px-3 py-1.5 text-xs font-medium text-[#1f2a44] hover:bg-[#f2efe8] dark:border-[#334155] dark:text-[#cbd5e1] dark:hover:bg-[#1e293b]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Blog Post
            </button>

            {bundle.blog.map((post, idx) => (
              <div
                key={post.slug}
                className="rounded-lg border border-[#c7b8a6]/75 p-4 dark:border-[#334155]"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    value={post.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      const next = [...bundle.blog];
                      next[idx] = {
                        ...post,
                        title,
                        seo: { ...post.seo, title },
                      };
                      setBundle({ ...bundle, blog: next });
                    }}
                    className="w-full bg-transparent text-sm font-semibold text-[#0b1320] outline-none dark:text-[#f1f5f9]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setBundle({
                        ...bundle,
                        blog: bundle.blog.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-rose-500 hover:text-rose-600"
                    aria-label="Delete blog post"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className={labelClass}>Category</label>
                    <select
                      value={post.category}
                      onChange={(e) => {
                        const next = [...bundle.blog];
                        next[idx] = {
                          ...post,
                          category: e.target.value as Exclude<
                            BlogCategory,
                            "All"
                          >,
                        };
                        setBundle({ ...bundle, blog: next });
                      }}
                      className={inputClass}
                    >
                      {BLOG_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Published Date</label>
                    <input
                      value={post.publishedAt}
                      onChange={(e) => {
                        const next = [...bundle.blog];
                        next[idx] = { ...post, publishedAt: e.target.value };
                        setBundle({ ...bundle, blog: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Reading Time</label>
                    <input
                      value={post.readingTime}
                      onChange={(e) => {
                        const next = [...bundle.blog];
                        next[idx] = { ...post, readingTime: e.target.value };
                        setBundle({ ...bundle, blog: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className={labelClass}>Slug</label>
                    <input
                      value={post.slug}
                      onChange={(e) => {
                        const next = [...bundle.blog];
                        next[idx] = {
                          ...post,
                          slug: slugify(e.target.value) || post.slug,
                        };
                        setBundle({ ...bundle, blog: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className={labelClass}>Excerpt</label>
                    <textarea
                      rows={2}
                      value={post.excerpt}
                      onChange={(e) => {
                        const excerpt = e.target.value;
                        const next = [...bundle.blog];
                        next[idx] = {
                          ...post,
                          excerpt,
                          seo: { ...post.seo, description: excerpt },
                        };
                        setBundle({ ...bundle, blog: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className={labelClass}>
                      Content Paragraphs (one paragraph per line)
                    </label>
                    <textarea
                      rows={4}
                      value={post.content.join("\n")}
                      onChange={(e) => {
                        const next = [...bundle.blog];
                        next[idx] = {
                          ...post,
                          content: splitLines(e.target.value),
                        };
                        setBundle({ ...bundle, blog: next });
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === "password" && (
          <form onSubmit={handleChangePassword} className="max-w-md space-y-4">
            <div>
              <h2 className="text-base font-semibold text-[#0b1320] dark:text-[#f1f5f9]">
                Change Owner Password
              </h2>
              <p className="mt-1 text-xs text-[#4c5568] dark:text-[#94a3b8]">
                Updates <code className="font-mono">ADMIN_PASSWORD</code> in your local <code className="font-mono">.env.local</code> immediately. On Vercel, update it in Settings &rarr; Environment Variables.
              </p>
            </div>

            <div>
              <label htmlFor="pw-current" className={labelClass}>
                Current Password
              </label>
              <input
                id="pw-current"
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="pw-new" className={labelClass}>
                New Password (min 8 characters)
              </label>
              <input
                id="pw-new"
                type="password"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="pw-confirm" className={labelClass}>
                Confirm New Password
              </label>
              <input
                id="pw-confirm"
                type="password"
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={inputClass}
              />
            </div>

            {pwMessage && (
              <p
                className={`rounded-lg border px-3 py-2 text-xs ${
                  pwMessage.ok
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                    : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
                }`}
              >
                {pwMessage.text}
              </p>
            )}

            <button
              type="submit"
              disabled={pwSaving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0b1320] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1f2a44] disabled:opacity-60 dark:bg-[#b46a55] dark:text-[#f8fafc] dark:hover:bg-[#9c5643]"
            >
              <Lock className="h-4 w-4" />
              {pwSaving ? "Updating..." : "Update Password"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
