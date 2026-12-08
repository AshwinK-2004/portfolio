'use client';

import React, { useState } from 'react';
import { siteConfig } from '@/data/portfolioData';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Send,
  FolderGit2,
} from 'lucide-react';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'submitted'>(
    'idle'
  );
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setTimeout(() => {
      setFormState('submitted');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormState('idle'), 4000);
    }, 450);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Oversized Editorial Typographic Feature Banner */}
      <div className="relative mb-20 flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-zinc-200/90 bg-white px-4 py-14 text-center shadow-tactile-card dark:border-zinc-800 dark:bg-[#121215] sm:py-20">
        <p className="font-handwriting text-3xl font-bold text-zinc-700 dark:text-zinc-300 sm:text-4xl">
          Always shipping what matters
        </p>

        {/* Giant Display Wordmark in Deep Emerald with Overlapping Floating Pill Action Buttons */}
        <div className="relative mt-2 flex w-full items-center justify-center">
          <span
            aria-hidden="true"
            className="select-none text-[24vw] font-extrabold leading-[0.84] tracking-[-0.06em] text-[#059669] dark:text-emerald-500 sm:text-[18vw] lg:text-[13.5rem]"
          >
            {siteConfig.editorialWordmark}
          </span>

          {/* Overlapping Floating Glass Pill Action Buttons */}
          <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-3 px-2">
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-zinc-950 transition-transform hover:-translate-y-0.5 hover:text-[#059669] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 dark:text-white dark:hover:text-emerald-400 sm:text-sm"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#d97706] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 dark:bg-white dark:text-zinc-950 dark:hover:bg-amber-400 sm:text-sm"
            >
              <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              <span>All Projects</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Connect Header */}
      <div className="max-w-2xl">
        <p className="font-handwriting text-3xl font-bold text-[#059669] dark:text-emerald-400 sm:text-4xl">
          Start a conversation
        </p>
        <h2
          id="contact-heading"
          className="mt-1 text-3xl font-extrabold tracking-[-0.03em] text-zinc-950 dark:text-zinc-50 sm:text-5xl"
        >
          Connect
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
          Interested in software engineering internships, AI projects, or technical collaborations in {siteConfig.location}? Copy my email directly or reach out below.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Direct Channels */}
        <div className="space-y-4 lg:col-span-5">
          <div className="tactile-surface rounded-3xl p-6">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Direct Email
            </span>
            <p className="mt-2 truncate font-mono text-sm font-semibold text-zinc-950 dark:text-zinc-100">
              {siteConfig.email}
            </p>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={
                copied ? 'Email address copied to clipboard' : 'Copy email address'
              }
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-zinc-950 px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#059669] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 dark:bg-white dark:text-zinc-950 dark:hover:bg-emerald-400 sm:text-sm"
            >
              {copied ? (
                <>
                  <Check
                    className="h-4 w-4 text-emerald-400 dark:text-[#047857]"
                    aria-hidden="true"
                  />
                  <span>Email copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy email address</span>
                </>
              )}
            </button>
          </div>

          <div className="rounded-3xl border border-[#059669]/25 bg-[#059669]/[0.06] p-6 dark:border-emerald-500/30 dark:bg-emerald-950/25">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#047857] dark:text-emerald-300">
              Profiles &amp; Code
            </span>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Explore repositories on GitHub or connect professionally on LinkedIn.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Ashwin Ketheeswaran on LinkedIn"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#059669] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#047857] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 sm:text-sm"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Ashwin Ketheeswaran on GitHub"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-xs font-semibold text-zinc-900 transition-colors hover:border-[#059669]/40 hover:text-[#059669] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-100 dark:hover:text-emerald-400 sm:text-sm"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form in SpotlightCard */}
        <div className="lg:col-span-7">
          <SpotlightCard className="h-full">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 transition-colors focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/25 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:focus:bg-zinc-900"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                  >
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 transition-colors focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/25 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:focus:bg-zinc-900"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  placeholder="Share a quick note about your team, project, or inquiry..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full resize-none rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 transition-colors focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/25 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:focus:bg-zinc-900"
                />
              </div>

              <button
                type="submit"
                disabled={formState === 'submitting'}
                aria-live="polite"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#059669] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#047857] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 disabled:opacity-60"
              >
                {formState === 'submitting' ? (
                  <span>Opening mail draft...</span>
                ) : formState === 'submitted' ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Email draft opened</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send message</span>
                  </>
                )}
              </button>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
