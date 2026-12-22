"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, Send } from "lucide-react";
import { profileData as defaultProfileData } from "@/data/profile";
import type { ProfileData } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

interface FormFeedback {
  type: "success" | "error" | "config-required";
  message: string;
}

export function ContactSection({ profileData = defaultProfileData }: { profileData?: ProfileData }) {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback | null>(null);

  const validate = (): string | null => {
    if (form.name.trim().length < 2) return "Please enter your name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) return "Please enter a subject (at least 3 characters).";
    if (form.message.trim().length < 10) return "Please enter a message (at least 10 characters).";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const validationError = validate();
    if (validationError) {
      setFeedback({ type: "error", message: validationError });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
      };

      if (response.status === 503 && data.configured === false) {
        setFeedback({
          type: "config-required",
          message:
            data.message ||
            "Email delivery backend is not configured yet. Set RESEND_API_KEY and CONTACT_TO_EMAIL in .env.local to enable live submissions.",
        });
      } else if (!response.ok || !data.ok) {
        setFeedback({
          type: "error",
          message: data.message || "Unable to send your message right now. Please try again.",
        });
      } else {
        setFeedback({
          type: "success",
          message: data.message || "Message sent successfully. Thank you for reaching out.",
        });
        setForm({ name: "", email: "", subject: "", message: "", website: "" });
      }
    } catch {
      setFeedback({
        type: "error",
        message: "Network error while contacting /api/contact. Please verify your server configuration.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#f2efe8] py-20 sm:py-24 dark:bg-[#0f172a]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="09 / Contact"
          title="Have an Interesting Idea? Let's Build Something Meaningful."
          description="Open to research collaborations, AI engineering discussions, and software engineering opportunities."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <a
              href={`mailto:${profileData.socials.email}`}
              className="flex items-center gap-3 rounded-xl border border-[#c7b8a6]/75 bg-white p-4 transition-colors hover:border-[#b46a55] dark:border-[#334155] dark:bg-[#0f172a] dark:hover:border-[#64748b]"
            >
              <Mail className="h-5 w-5 text-[#b46a55] dark:text-[#94a3b8]" />
              <div>
                <p className="text-xs font-medium text-[#4c5568] dark:text-[#cbd5e1]">Email</p>
                <p className="text-sm font-medium text-[#0b1320] dark:text-[#f1f5f9]">
                  {profileData.socials.email}
                </p>
              </div>
            </a>

            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-[#c7b8a6]/75 bg-white p-4 transition-colors hover:border-[#b46a55] dark:border-[#334155] dark:bg-[#0f172a] dark:hover:border-[#64748b]"
            >
              <Linkedin className="h-5 w-5 text-[#b46a55] dark:text-[#94a3b8]" />
              <div>
                <p className="text-xs font-medium text-[#4c5568] dark:text-[#cbd5e1]">LinkedIn</p>
                <p className="text-sm font-medium text-[#0b1320] dark:text-[#f1f5f9]">
                  Connect on LinkedIn
                </p>
              </div>
            </a>

            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-[#c7b8a6]/75 bg-white p-4 transition-colors hover:border-[#b46a55] dark:border-[#334155] dark:bg-[#0f172a] dark:hover:border-[#64748b]"
            >
              <Github className="h-5 w-5 text-[#b46a55] dark:text-[#94a3b8]" />
              <div>
                <p className="text-xs font-medium text-[#4c5568] dark:text-[#cbd5e1]">GitHub</p>
                <p className="text-sm font-medium text-[#0b1320] dark:text-[#f1f5f9]">
                  Explore Repositories
                </p>
              </div>
            </a>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-[#c7b8a6]/75 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-[#334155] dark:bg-[#0f172a]"
          >
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-[#1f2a44] dark:text-[#cbd5e1]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-lg border border-[#c7b8a6]/75 bg-[#f2efe8] px-3 py-2 text-sm text-[#0b1320] outline-none transition-colors focus:border-[#b46a55] focus:bg-white dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#f1f5f9] dark:focus:border-[#94a3b8]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-[#1f2a44] dark:text-[#cbd5e1]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-lg border border-[#c7b8a6]/75 bg-[#f2efe8] px-3 py-2 text-sm text-[#0b1320] outline-none transition-colors focus:border-[#b46a55] focus:bg-white dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#f1f5f9] dark:focus:border-[#94a3b8]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-[#1f2a44] dark:text-[#cbd5e1]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Research collaboration, project inquiry, or hello"
                className="mt-1.5 w-full rounded-lg border border-[#c7b8a6]/75 bg-[#f2efe8] px-3 py-2 text-sm text-[#0b1320] outline-none transition-colors focus:border-[#b46a55] focus:bg-white dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#f1f5f9] dark:focus:border-[#94a3b8]"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-[#1f2a44] dark:text-[#cbd5e1]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your idea or project..."
                className="mt-1.5 w-full rounded-lg border border-[#c7b8a6]/75 bg-[#f2efe8] px-3 py-2 text-sm text-[#0b1320] outline-none transition-colors focus:border-[#b46a55] focus:bg-white dark:border-[#334155] dark:bg-[#1e293b]/80 dark:text-[#f1f5f9] dark:focus:border-[#94a3b8]"
              />
            </div>

            {feedback && (
              <div
                role="status"
                className={`mt-4 flex items-start gap-2.5 rounded-lg border p-3 text-xs leading-relaxed ${
                  feedback.type === "success"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                    : feedback.type === "config-required"
                    ? "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300"
                    : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
                }`}
              >
                {feedback.type === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{feedback.message}</span>
              </div>
            )}

            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="text-[11px] text-[#4c5568] dark:text-[#cbd5e1]">
                Your message is sent directly to my inbox.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0b1320] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1f2a44] disabled:opacity-60 dark:bg-[#b46a55] dark:text-[#f8fafc] dark:hover:bg-[#9c5643]"
              >
                <Send className="h-3.5 w-3.5" />
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
