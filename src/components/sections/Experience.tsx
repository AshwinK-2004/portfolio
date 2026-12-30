'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { educationLedger, experienceTimeline } from '@/data/portfolioData';
import { CredentialPreview } from '@/types/portfolio';
import { Badge } from '@/components/ui/Badge';
import { TextReveal } from '@/components/ui/TextReveal';
import {
  Award,
  ArrowUpRight,
  Calendar,
  MapPin,
  X,
  FileBadge2,
  Code2,
} from 'lucide-react';

export function Experience() {
  const [activeCredential, setActiveCredential] =
    useState<CredentialPreview | null>(null);

  useEffect(() => {
    if (!activeCredential) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCredential(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeCredential]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28 lg:px-8 lg:py-32">
      {/* EDUCATION & CREDENTIALS — Asymmetric Sticky Split */}
      <section
        id="education"
        aria-labelledby="education-heading"
        className="scroll-mt-28"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Sticky Left Anchor */}
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <div className="group/heading pointer-events-none w-fit">
              <p className="pointer-events-auto w-fit font-handwriting text-3xl font-bold text-[#047857] transition-[letter-spacing,transform] duration-300 ease-out group-hover/heading:-translate-y-0.5 group-hover/heading:tracking-[0.02em] dark:text-emerald-400 sm:text-4xl">
                My academic journey
              </p>
              <TextReveal className="mt-1">
                <h2
                  id="education-heading"
                  className="text-section-heading pointer-events-auto inline-block font-extrabold text-zinc-950 transition-[letter-spacing,transform] duration-300 ease-out group-hover/heading:translate-x-0.5 group-hover/heading:tracking-[-0.015em] dark:text-zinc-50"
                >
                  Education
                </h2>
              </TextReveal>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Structured coursework in algorithms, databases, and machine learning paired with applied engineering projects.
            </p>

            {educationLedger[0] && (
              <div className="tactile-surface mt-6 rounded-2xl p-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#047857] dark:text-emerald-400">
                  {educationLedger[0].initials} • {educationLedger[0].campus ?? educationLedger[0].location}
                </span>
                <p className="mt-1.5 text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                  {educationLedger[0].standing ?? 'Undergraduate Track'}
                </p>
                {educationLedger[0].expectedGraduation && (
                  <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                    Expected Graduation: {educationLedger[0].expectedGraduation}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Right Scrolling Ledger Cards */}
          <div className="space-y-6 lg:col-span-8">
            {educationLedger.map((entry) => (
              <article
                key={entry.id}
                className="tactile-surface rounded-2xl p-6 transition-shadow duration-300 hover:shadow-tactile-card-hover dark:hover:shadow-tactile-card-hover-dark sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-200/80 pb-5 dark:border-zinc-800">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white font-mono text-sm font-bold text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-100">
                      {entry.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                        {entry.institution}
                        {entry.campus ? ` — ${entry.campus}` : ''}
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-zinc-600 dark:text-zinc-400">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        {entry.location}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#047857] dark:text-emerald-400">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {entry.period}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-2xl">
                  {entry.degree}
                </h3>

                {(entry.standing || entry.expectedGraduation || entry.gpa) && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {entry.standing && (
                      <Badge variant="emerald" size="sm">
                        {entry.standing}
                      </Badge>
                    )}
                    {entry.expectedGraduation && (
                      <Badge variant="amber" size="sm">
                        Expected Graduation: {entry.expectedGraduation}
                      </Badge>
                    )}
                    {entry.gpa && (
                      <Badge variant="outline" size="sm">
                        GPA: {entry.gpa}
                      </Badge>
                    )}
                  </div>
                )}

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {entry.description}
                </p>

                <div className="mt-5">
                  <p className="mb-2.5 font-mono text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                    Notable Modules
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(entry.modules ?? entry.highlights).map((item) => (
                      <Badge key={item} variant="default" size="sm">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>

                {entry.activities && entry.activities.length > 0 && (
                  <div className="mt-5">
                    <p className="mb-2.5 font-mono text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                      Achievements &amp; Activities
                    </p>
                    <ul className="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                      {entry.activities.map((activity) => (
                        <li key={activity} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b45309] dark:bg-amber-400"
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed">{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Cleanly hidden when credentials array is empty */}
                {entry.credentials.length > 0 && (
                  <div className="mt-6">
                    <p className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                      Certificates &amp; Achievements — Click to inspect
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {entry.credentials.map((cred) => (
                        <button
                          key={cred.id}
                          type="button"
                          onClick={() => setActiveCredential(cred)}
                          aria-label={`Preview credential: ${cred.title}`}
                          className="group flex items-center gap-3.5 rounded-2xl border border-zinc-200/90 bg-white p-3 text-left shadow-tactile-card transition-all hover:-translate-y-0.5 hover:border-[#047857]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 dark:border-zinc-800 dark:bg-[#121215] dark:hover:border-emerald-500/40 dark:focus-visible:ring-offset-zinc-950"
                        >
                          {/* Stylized Thumbnail Frame */}
                          <div
                            className={`relative flex h-16 w-20 shrink-0 flex-col items-center justify-center overflow-hidden rounded-xl border p-2 ${cred.accent === 'amber'
                                ? 'border-[#d97706]/25 bg-[#f7ede2] dark:border-amber-500/30 dark:bg-amber-950/30'
                                : 'border-[#047857]/25 bg-emerald-50/80 dark:border-emerald-500/30 dark:bg-emerald-950/30'
                              }`}
                          >
                            <FileBadge2
                              className={`h-5 w-5 ${cred.accent === 'amber'
                                  ? 'text-[#92400e] dark:text-amber-400'
                                  : 'text-[#047857] dark:text-emerald-400'
                                }`}
                              aria-hidden="true"
                            />
                            <span className="mt-1 font-mono text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                              {cred.date}
                            </span>
                          </div>

                          {/* Title + Issuer Badge */}
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-bold text-zinc-950 group-hover:text-[#047857] dark:text-zinc-100 dark:group-hover:text-emerald-400">
                              {cred.title}
                            </p>
                            <div className="mt-1.5 flex items-center gap-2">
                              <Badge
                                variant={cred.accent === 'amber' ? 'amber' : 'emerald'}
                                size="sm"
                              >
                                {cred.issuer}
                              </Badge>
                            </div>
                          </div>

                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#047857] dark:group-hover:text-emerald-400"
                            aria-hidden="true"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ENGINEERING FOCUS & INDEPENDENT BUILDING — Asymmetric Sticky Split */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="mt-20 scroll-mt-28 sm:mt-28"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Sticky Left Anchor */}
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <div className="group/heading pointer-events-none w-fit">
              <p className="pointer-events-auto w-fit font-handwriting text-3xl font-bold text-[#047857] transition-[letter-spacing,transform] duration-300 ease-out group-hover/heading:-translate-y-0.5 group-hover/heading:tracking-[0.02em] dark:text-emerald-400 sm:text-4xl">
                Engineering focus &amp; independent building
              </p>
              <TextReveal className="mt-1">
                <h2
                  id="experience-heading"
                  className="text-section-heading pointer-events-auto inline-block font-extrabold text-zinc-950 transition-[letter-spacing,transform] duration-300 ease-out group-hover/heading:translate-x-0.5 group-hover/heading:tracking-[-0.015em] dark:text-zinc-50"
                >
                  Experience
                </h2>
              </TextReveal>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Hands-on software engineering across backend transactions, machine learning pipelines, and embedded hardware.
            </p>

            <div className="tactile-surface mt-6 rounded-2xl p-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#b45309] dark:text-amber-400">
                Open for Internship
              </span>
              <p className="mt-1.5 text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                6-Mo SWE / Full-Stack / AI
              </p>
              <a
                href="#contact"
                className="btn-link mt-2 text-xs font-semibold"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Scrolling Experience Cards */}
          <div className="space-y-6 lg:col-span-8">
            {experienceTimeline.map((item) => (
              <article
                key={item.id}
                className="tactile-surface rounded-2xl p-6 transition-shadow duration-300 hover:shadow-tactile-card-hover dark:hover:shadow-tactile-card-hover-dark sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-200/80 pb-5 dark:border-zinc-800">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-800 shadow-sm dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-200">
                      <Code2 className="h-5 w-5 text-[#047857] dark:text-emerald-400" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                        {item.companyOrInstitution}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                        {item.location}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-medium text-[#047857] dark:text-emerald-400">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {item.role}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                  {item.description.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b45309] dark:bg-amber-400"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.badges.map((badge) => (
                    <Badge key={badge} variant="outline" size="sm">
                      {badge}
                    </Badge>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Credential / Achievement Preview Modal */}
      <AnimatePresence>
        {activeCredential && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="credential-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCredential(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-[#121215]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${activeCredential.accent === 'amber'
                        ? 'bg-[#f7ede2] text-[#92400e] dark:bg-amber-500/15 dark:text-amber-400'
                        : 'bg-[#047857]/15 text-[#047857] dark:bg-emerald-500/15 dark:text-emerald-400'
                      }`}
                  >
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <Badge
                      variant={
                        activeCredential.accent === 'amber' ? 'amber' : 'emerald'
                      }
                      size="sm"
                    >
                      {activeCredential.issuer}
                    </Badge>
                    <p className="mt-1 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                      Issued {activeCredential.date} • ID: {activeCredential.credentialId}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCredential(null)}
                  aria-label="Close credential preview"
                  className="btn-icon h-9 w-9"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50/80 p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
                <p className="font-handwriting text-xl font-bold text-[#047857] dark:text-emerald-400">
                  Certificate Preview
                </p>
                <h3
                  id="credential-modal-title"
                  className="mt-1 text-lg font-extrabold text-zinc-950 dark:text-zinc-50"
                >
                  {activeCredential.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {activeCredential.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveCredential(null)}
                  className="btn-secondary px-4 py-2 text-xs"
                >
                  Close
                </button>
                {activeCredential.verifyUrl && (
                  <a
                    href={activeCredential.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary px-4 py-2 text-xs"
                  >
                    <span>Verify Credential</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
