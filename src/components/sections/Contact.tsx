'use client';

import React, { useState } from 'react';
import { siteConfig } from '@/data/portfolioData';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { TextReveal } from '@/components/ui/TextReveal';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { BuildPixelTrail } from '@/components/ui/BuildPixelTrail';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Send,
  FolderGit2,
  AlertCircle,
  Mail,
  Loader2,
} from 'lucide-react';

type FormStatus =
  | 'idle'
  | 'submitting'
  | 'submitted'
  | 'fallback'
  | 'error';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState<FormStatus>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [validationError, setValidationError] = useState<string>('');
  const [botcheck, setBotcheck] = useState(false);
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

  const buildFallbackMailto = () => {
    const trimmedName = formData.name.trim() || 'Visitor';
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  const validateFields = (): string | null => {
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (name.length < 2) {
      return 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(email)) {
      return 'Please enter a valid email address.';
    }
    if (message.length < 10) {
      return 'Please enter a message of at least 10 characters.';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');
    setStatusMessage('');

    const fieldError = validateFields();
    if (fieldError) {
      setValidationError(fieldError);
      return;
    }

    // Honeypot spam trap: silently resolve if botchecked
    if (botcheck) {
      setFormState('submitted');
      setStatusMessage('Thank you! Your message has been received.');
      setFormData({ name: '', email: '', message: '' });
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

    // Graceful fallback when Web3Forms key is not yet configured in .env.local
    if (!accessKey) {
      setFormState('fallback');
      setStatusMessage(
        'Direct form delivery is not configured in this environment yet. Use the button below to open your pre-filled email draft directly.'
      );
      return;
    }

    setFormState('submitting');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          subject: `Portfolio Inquiry from ${formData.name.trim()}`,
          from_name: `${siteConfig.name} Portfolio`,
          botcheck: false,
        }),
      });

      const result: { success?: boolean; message?: string } =
        await response.json();

      if (response.ok && result.success) {
        setFormState('submitted');
        setStatusMessage(
          'Message sent! Thank you for reaching out — I will get back to you soon.'
        );
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormState('error');
        setStatusMessage(
          result.message ||
            'Could not deliver the form right now. You can send your pre-filled message directly via email below.'
        );
      }
    } catch {
      setFormState('error');
      setStatusMessage(
        'Network error while sending message. You can send your pre-filled message directly via email below.'
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl scroll-mt-28 px-4 py-20 sm:px-6 md:py-28 lg:px-8 lg:py-32"
    >
      {/* Oversized Editorial Typographic Feature Banner */}
      <div className="group/banner relative mb-20 flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/75 px-4 py-14 text-center shadow-tactile-card backdrop-blur-xl transition-shadow duration-300 hover:shadow-tactile-card-hover dark:border-white/10 dark:bg-zinc-900/65 dark:shadow-tactile-card-dark dark:hover:shadow-tactile-card-hover-dark sm:py-20">
        <BuildPixelTrail />

        <p className="relative z-10 font-handwriting text-3xl font-bold text-zinc-700 transition-[letter-spacing] duration-300 group-hover/banner:tracking-[0.02em] dark:text-zinc-300 sm:text-4xl">
          Always shipping what matters
        </p>

        {/* Giant Display Wordmark in Deep Emerald with Overlapping Floating Pill Action Buttons */}
        <div className="relative z-10 mt-2 flex w-full flex-col items-center justify-center sm:flex-row">
          <span
            aria-hidden="true"
            className="select-none text-[22vw] font-extrabold leading-[0.84] tracking-[-0.06em] text-[#047857] transition-[letter-spacing,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/banner:scale-[1.015] group-hover/banner:tracking-[-0.02em] dark:text-emerald-500 sm:text-[18vw] lg:text-[13.5rem]"
          >
            {siteConfig.editorialWordmark}
          </span>

          {/* Overlapping Floating Glass Pill Action Buttons */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 px-2 sm:absolute sm:inset-0 sm:mt-0 sm:gap-3">
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill group/gh inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-zinc-950 transition-all hover:-translate-y-0.5 hover:text-[#047857] active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 dark:text-white dark:hover:text-emerald-400 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span className="inline-grid overflow-hidden align-top">
                <span className="col-start-1 row-start-1 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/gh:-translate-y-full">
                  View GitHub
                </span>
                <span
                  aria-hidden="true"
                  className="col-start-1 row-start-1 translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/gh:translate-y-0"
                >
                  View GitHub
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/gh:-translate-y-0.5 group-hover/gh:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#projects"
              className="group/all inline-flex items-center gap-2 rounded-full bg-zinc-950 px-4 py-2 text-xs font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#b45309] active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 dark:bg-white dark:text-zinc-950 dark:hover:bg-amber-400 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              <span className="inline-grid overflow-hidden align-top">
                <span className="col-start-1 row-start-1 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/all:-translate-y-full">
                  All Projects
                </span>
                <span
                  aria-hidden="true"
                  className="col-start-1 row-start-1 translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/all:translate-y-0"
                >
                  All Projects
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/all:-translate-y-0.5 group-hover/all:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Connect Header */}
      <div className="max-w-2xl">
        <div className="group/heading pointer-events-none w-fit">
          <p className="pointer-events-auto w-fit font-handwriting text-3xl font-bold text-[#047857] transition-[letter-spacing,transform] duration-300 ease-out group-hover/heading:-translate-y-0.5 group-hover/heading:tracking-[0.02em] dark:text-emerald-400 sm:text-4xl">
            Start a conversation
          </p>
          <TextReveal className="mt-1">
            <h2
              id="contact-heading"
              className="text-section-heading pointer-events-auto inline-block font-extrabold text-zinc-950 transition-[letter-spacing,transform] duration-300 ease-out group-hover/heading:translate-x-0.5 group-hover/heading:tracking-[-0.015em] dark:text-zinc-50"
            >
              Connect
            </h2>
          </TextReveal>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
          Interested in software engineering internships, AI projects, or technical collaborations in {siteConfig.location}? Copy my email directly or send a message below.
        </p>
      </div>

      {/* Availability Summary Strip */}
      <div className="mt-6 rounded-2xl border border-[#047857]/25 bg-[#047857]/[0.05] px-5 py-4 dark:border-emerald-500/30 dark:bg-emerald-950/25">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-700 dark:text-zinc-300 sm:text-sm">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#047857] dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-[#047857] dark:bg-emerald-400" aria-hidden="true" />
            {siteConfig.availabilityDetails.badge}
          </span>
          <span>
            <strong className="font-semibold text-zinc-950 dark:text-zinc-100">Role:</strong>{' '}
            {siteConfig.availabilityDetails.roleType}
          </span>
          <span>
            <strong className="font-semibold text-zinc-950 dark:text-zinc-100">Duration:</strong>{' '}
            {siteConfig.availabilityDetails.duration}
          </span>
          <span>
            <strong className="font-semibold text-zinc-950 dark:text-zinc-100">Start:</strong>{' '}
            {siteConfig.availabilityDetails.startDate}
          </span>
          <span>
            <strong className="font-semibold text-zinc-950 dark:text-zinc-100">Mode:</strong>{' '}
            {siteConfig.availabilityDetails.workMode}
          </span>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Direct Channels */}
        <div className="space-y-4 lg:col-span-5">
          <div className="tactile-surface rounded-2xl p-6">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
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
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 px-4 py-3 text-xs font-semibold text-white transition-all active:scale-[0.97] hover:bg-[#047857] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 dark:bg-white dark:text-zinc-950 dark:hover:bg-emerald-400 sm:text-sm"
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

          <div className="rounded-2xl border border-[#047857]/25 bg-[#047857]/[0.06] p-6 dark:border-emerald-500/30 dark:bg-emerald-950/25">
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
                className="btn-primary group/soc px-4 py-3 text-xs sm:text-sm"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover/soc:-translate-y-0.5 group-hover/soc:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Ashwin Ketheeswaran on GitHub"
                className="btn-secondary group/soc px-4 py-3 text-xs sm:text-sm"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover/soc:-translate-y-0.5 group-hover/soc:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Web3Forms Contact Form in SpotlightCard */}
        <div className="lg:col-span-7">
          <SpotlightCard className="h-full">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Hidden Honeypot Input for Spam Protection */}
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                className="hidden"
                aria-hidden="true"
              />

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
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (validationError) setValidationError('');
                      if (formState !== 'idle' && formState !== 'submitting') {
                        setFormState('idle');
                      }
                    }}
                    className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 transition-colors focus:border-[#047857] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#047857]/25 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:focus:bg-zinc-900"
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
                    name="email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (validationError) setValidationError('');
                      if (formState !== 'idle' && formState !== 'submitting') {
                        setFormState('idle');
                      }
                    }}
                    className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 transition-colors focus:border-[#047857] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#047857]/25 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:focus:bg-zinc-900"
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
                  name="message"
                  required
                  minLength={10}
                  rows={4}
                  placeholder="Share a quick note about your team, project, or inquiry..."
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (validationError) setValidationError('');
                    if (formState !== 'idle' && formState !== 'submitting') {
                      setFormState('idle');
                    }
                  }}
                  className="w-full resize-none rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-950 placeholder-zinc-400 transition-colors focus:border-[#047857] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#047857]/25 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:focus:bg-zinc-900"
                />
              </div>

              {/* Accessible Validation / Submission Feedback Region */}
              <div aria-live="polite" className="space-y-2">
                {validationError && (
                  <div className="flex items-start gap-2 rounded-xl border border-amber-500/30 bg-[#f7ede2] px-4 py-3 text-xs font-medium text-[#92400e] dark:bg-amber-500/10 dark:text-amber-300">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{validationError}</span>
                  </div>
                )}

                {formState === 'submitted' && statusMessage && (
                  <div className="flex items-start gap-2 rounded-xl border border-[#047857]/30 bg-[#047857]/10 px-4 py-3 text-xs font-medium text-[#047857] dark:text-emerald-300">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {(formState === 'fallback' || formState === 'error') &&
                  statusMessage && (
                    <div className="space-y-2.5 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
                      <p className="leading-relaxed">{statusMessage}</p>
                      <a
                        href={buildFallbackMailto()}
                        className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#047857] dark:bg-white dark:text-zinc-950 dark:hover:bg-emerald-400"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send via {siteConfig.email}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
              </div>

              <MagneticButton className="w-full">
                <button
                  type="submit"
                  disabled={formState === 'submitting'}
                  className={`btn-primary group/send relative w-full overflow-hidden px-5 py-3.5 text-sm disabled:opacity-60 ${
                    formState !== 'submitted' ? 'btn-send-liquid' : ''
                  }`}
                >
                  {formState !== 'submitting' && formState !== 'submitted' && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex h-[165%] translate-y-full flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/send:translate-y-0 motion-reduce:transition-none"
                    >
                      <svg
                        viewBox="0 0 280 20"
                        preserveAspectRatio="none"
                        className="-ml-[15%] block h-5 w-[130%] shrink-0 fill-[#10b981] transition-transform duration-700 ease-out group-hover/send:translate-x-[6%]"
                      >
                        <path d="M0,12 C45,2 95,20 140,10 C185,0 235,18 280,8 L280,20 L0,20 Z" />
                      </svg>
                      <span className="-mt-px block flex-1 bg-gradient-to-b from-[#10b981] via-[#059669] to-[#047857]" />
                    </span>
                  )}

                  <span className="relative z-10 inline-flex items-center justify-center gap-1.5">
                    {formState === 'submitting' ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Sending message...</span>
                      </>
                    ) : formState === 'submitted' ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Message sent</span>
                      </>
                    ) : (
                      <>
                        <Send
                          className="h-4 w-4 transition-transform duration-300 group-hover/send:-translate-y-0.5 group-hover/send:translate-x-0.5"
                          aria-hidden="true"
                        />
                        <span>Send message</span>
                      </>
                    )}
                  </span>
                </button>
              </MagneticButton>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
