'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig, socialLinks } from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
  Sparkles,
  Twitter,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  github: <Github className="h-3.5 w-3.5" />,
  linkedin: <Linkedin className="h-3.5 w-3.5" />,
  twitter: <Twitter className="h-3.5 w-3.5" />,
  mail: <Mail className="h-3.5 w-3.5" />,
};

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'submitted'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (error) {
      console.error('Failed to copy text', error);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setFormState('submitting');
    setTimeout(() => {
      setFormState('submitted');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormState('idle'), 4000);
    }, 800);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="px-6 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            id="contact-heading"
            index="06"
            eyebrow="Contact"
            title={
              <>
                Let&apos;s build
                <br />
                <span className="italic text-emerald-600 dark:text-emerald-400">
                  something that lasts.
                </span>
              </>
            }
            description="Have an engineering project, an architectural question, or an open role? Reach out directly or send a message."
          />

          <div className="mt-8">
            <a
              href={`mailto:${siteConfig.email}`}
              className="group inline-flex max-w-full items-center gap-2 break-all font-display text-2xl tracking-tight text-zinc-900 transition-colors hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-zinc-50 dark:hover:text-emerald-400 sm:text-3xl"
            >
              {siteConfig.email}
              <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email address copied to clipboard' : 'Copy email address'}
                className="inline-flex items-center gap-2 border-b border-zinc-300 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-600 transition-colors hover:border-emerald-500 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-zinc-700 dark:text-zinc-400 dark:hover:text-emerald-400"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy email'}</span>
              </button>

              <a
                href={siteConfig.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-zinc-300 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-600 transition-colors hover:border-emerald-500 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-zinc-700 dark:text-zinc-400 dark:hover:text-emerald-400"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Schedule a call</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3">
              {socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-zinc-500 transition-colors hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-zinc-400 dark:hover:text-emerald-400"
                >
                  {iconMap[social.icon] || <Sparkles className="h-3.5 w-3.5" />}
                  <span>{social.platform}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="border border-zinc-200 bg-white/60 p-6 dark:border-zinc-800 dark:bg-white/[0.02] sm:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan"
                    value={formData.name}
                    onChange={(event) =>
                      setFormData({ ...formData, name: event.target.value })
                    }
                    className="w-full rounded-md border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 transition-colors focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-white/[0.03] dark:text-zinc-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400"
                  >
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(event) =>
                      setFormData({ ...formData, email: event.target.value })
                    }
                    className="w-full rounded-md border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 transition-colors focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-white/[0.03] dark:text-zinc-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400"
                >
                  Message / project overview
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={6}
                  placeholder="Tell me about what you are looking to build or achieve..."
                  value={formData.message}
                  onChange={(event) =>
                    setFormData({ ...formData, message: event.target.value })
                  }
                  className="w-full resize-none rounded-md border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 transition-colors focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-white/[0.03] dark:text-zinc-100"
                />
              </div>

              <button
                type="submit"
                disabled={formState === 'submitting'}
                aria-live="polite"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-500/20 transition-colors hover:bg-emerald-600 disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 sm:w-auto"
              >
                {formState === 'submitting' ? (
                  <span>Transmitting...</span>
                ) : formState === 'submitted' ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Message received</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
