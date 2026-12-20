'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { siteConfig, socialLinks, keyMetrics } from '@/data/portfolioData';
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Sparkles,
  Terminal,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  github: <Github className="h-4 w-4" aria-hidden="true" />,
  linkedin: <Linkedin className="h-4 w-4" aria-hidden="true" />,
  mail: <Mail className="h-4 w-4" aria-hidden="true" />,
};

export function Hero() {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section
      id="hero"
      aria-label="Introduction and overview"
      className="relative mx-auto max-w-6xl scroll-mt-28 px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36 lg:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Editorial Intro + Social Glass Row + 2-Col Metric Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <p className="font-handwriting text-3xl font-bold text-[#047857] dark:text-emerald-400 sm:text-4xl">
            {siteConfig.greeting}
          </p>

          <h1 className="mt-2 text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] text-zinc-950 dark:text-zinc-50 sm:text-6xl lg:text-[4.25rem]">
            {siteConfig.name}
          </h1>

          <p className="mt-3 text-sm font-semibold tracking-tight text-zinc-800 dark:text-zinc-200 sm:text-base">
            {siteConfig.title}
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            {siteConfig.tagline}
          </p>

          {/* Row of circular glass social icon buttons (GitHub, LinkedIn, Email) */}
          <div
            role="group"
            aria-label="Social links"
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            {socialLinks.map((social) => {
              const isMail = social.url.startsWith('mailto:');
              return (
                <a
                  key={social.platform}
                  href={social.url}
                  target={isMail ? undefined : '_blank'}
                  rel={isMail ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  title={social.platform}
                  className="glass-pill inline-flex h-11 w-11 items-center justify-center rounded-full text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#047857]/40 hover:text-[#047857] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 dark:text-zinc-300 dark:hover:text-emerald-400 dark:focus-visible:ring-offset-zinc-950"
                >
                  {iconMap[social.icon] || (
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  )}
                </a>
              );
            })}

            <a
              href="#projects"
              className="btn-primary ml-1 px-5 py-2.5 text-sm"
            >
              <span>Explore projects</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* 2-Column Editorial Metric Strip */}
          <div className="mt-10 grid max-w-xl grid-cols-1 gap-4 border-t border-zinc-200/90 pt-7 dark:border-zinc-800 sm:grid-cols-2 sm:gap-8">
            {keyMetrics.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
                    {metric.value}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full bg-[#d97706]"
                    aria-hidden="true"
                  />
                </div>
                <span className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {metric.label}
                </span>
                {metric.description && (
                  <span className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {metric.description}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Specific Internship Availability Panel */}
          <div className="mt-7 max-w-xl rounded-2xl border border-[#047857]/25 bg-[#047857]/[0.05] p-4 dark:border-emerald-500/30 dark:bg-emerald-950/25">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#047857] opacity-60 dark:bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#047857] dark:bg-emerald-400" />
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#047857] dark:text-emerald-300">
                {siteConfig.availabilityDetails.badge}
              </span>
            </div>

            <dl className="mt-3 grid grid-cols-1 gap-3 border-t border-[#047857]/15 pt-3 text-xs dark:border-emerald-500/20 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                  Role Type
                </dt>
                <dd className="mt-0.5 font-semibold text-zinc-900 dark:text-zinc-100">
                  {siteConfig.availabilityDetails.roleType}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                  Duration
                </dt>
                <dd className="mt-0.5 font-semibold text-zinc-900 dark:text-zinc-100">
                  {siteConfig.availabilityDetails.duration}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                  Availability
                </dt>
                <dd className="mt-0.5 font-semibold text-zinc-900 dark:text-zinc-100">
                  {siteConfig.availabilityDetails.startDate}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                  Work Mode
                </dt>
                <dd className="mt-0.5 font-semibold text-zinc-900 dark:text-zinc-100">
                  {siteConfig.availabilityDetails.workMode}
                </dd>
              </div>
            </dl>
          </div>
        </motion.div>

        {/* Right Column: Portrait Frame (/images/portrait.jpg) with AK Monogram Fallback + Edge Status Pills */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-[410px] lg:col-span-5 lg:ml-auto lg:mr-0"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white p-3 shadow-tactile-card dark:border-zinc-800 dark:bg-[#121215]">
            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-zinc-100 via-[#fafafa] to-emerald-50/70 dark:from-zinc-900 dark:via-[#141418] dark:to-emerald-950/30">
              {!portraitError ? (
                <>
                  <Image
                    src="/images/portrait.jpg"
                    alt={`${siteConfig.name} portrait`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 410px, 390px"
                    className="object-cover object-top transition-transform duration-500"
                    onError={() => setPortraitError(true)}
                  />
                  {/* Subtle bottom vignette to keep floating corner status pill legible */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950/30 via-transparent to-transparent"
                  />
                </>
              ) : (
                <>
                  {/* Fallback Architectural Grid & AK Monogram if portrait fails to load */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(9,9,11,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(9,9,11,0.04)_1px,transparent_1px)] bg-[size:28px_28px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#059669]/15 blur-2xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#d97706]/15 blur-2xl"
                  />

                  <div className="absolute inset-x-5 top-5 z-10 flex items-center justify-between font-mono text-xs font-medium tracking-wider text-zinc-600 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Terminal className="h-3.5 w-3.5 text-[#047857] dark:text-emerald-400" aria-hidden="true" />
                      {siteConfig.handle}
                    </span>
                    <span>06.9271° N, 79.8612° E</span>
                  </div>

                  <div className="relative z-10 flex flex-col items-center px-6 text-center">
                    <div className="relative flex h-36 w-36 items-center justify-center">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 rotate-6 rounded-2xl border border-[#047857]/25 bg-[#047857]/[0.04] dark:border-emerald-500/25 dark:bg-emerald-500/[0.06]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-2 -rotate-6 rounded-2xl border border-[#d97706]/25 bg-[#d97706]/[0.04] dark:border-amber-500/25 dark:bg-amber-500/[0.05]"
                      />
                      <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-zinc-200/90 bg-white/95 shadow-md dark:border-zinc-700/80 dark:bg-zinc-900/95">
                        <span className="text-4xl font-extrabold tracking-[-0.05em] text-zinc-950 dark:text-white">
                          {siteConfig.initials}
                        </span>
                        <span className="mt-1 flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#047857]" />
                          <span className="h-1.5 w-1.5 rounded-full bg-[#b45309]" />
                        </span>
                      </div>
                    </div>

                    <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-zinc-700 dark:text-zinc-300">
                      AI • Full-Stack • Embedded
                    </p>
                    <p className="mt-1 font-handwriting text-2xl font-bold text-[#047857] dark:text-emerald-400">
                      SLIIT • Artificial Intelligence
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Subtle Floating Corner Action Badge (bottom-right) */}
            <a
              href="#contact"
              aria-label="Open contact section to connect"
              className="glass-pill absolute bottom-6 right-6 z-20 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-zinc-900 transition-transform hover:-translate-y-0.5 hover:text-[#047857] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] dark:text-zinc-100 dark:hover:text-emerald-400"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#047857] opacity-60 dark:bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#047857] dark:bg-emerald-400" />
              </span>
              <span>{siteConfig.statusBadge}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Stacked Mini-Status Pills along the left edge */}
          <div
            role="group"
            aria-label="Quick profile highlights"
            className="mt-3 flex flex-wrap gap-2 sm:absolute sm:-left-5 sm:top-12 sm:z-20 sm:mt-0 sm:flex-col sm:items-start"
          >
            {siteConfig.heroStatusPills.map((pill, idx) => (
              <div
                key={pill}
                className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    idx === 1 ? 'bg-[#b45309] dark:bg-amber-400' : 'bg-[#047857] dark:bg-emerald-400'
                  }`}
                  aria-hidden="true"
                />
                <span>{pill}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
