'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  siteConfig,
  spotlightPillars,
  showcaseHighlight,
} from '@/data/portfolioData';
import {
  Play,
  ArrowUpRight,
  Layers,
  Cpu,
  Sparkles,
  X,
  CheckCircle2,
} from 'lucide-react';

const pillarIcons = [
  <Layers key="layers" className="h-4 w-4" aria-hidden="true" />,
  <Cpu key="cpu" className="h-4 w-4" aria-hidden="true" />,
  <Sparkles key="sparkles" className="h-4 w-4" aria-hidden="true" />,
];

const reelChapters = [
  {
    id: 'arch',
    time: '00:00',
    title: 'Distributed Telemetry & API Architecture',
    detail:
      'End-to-end typed Next.js + Go telemetry service with zero-downtime canary rollouts and sub-50ms p95 latencies.',
  },
  {
    id: 'ai',
    time: '00:48',
    title: 'Applied Vector Search & Citation Pipeline',
    detail:
      'Deterministic RAG pipeline combining semantic embeddings, re-ranking, and inline source verification.',
  },
  {
    id: 'ui',
    time: '01:35',
    title: 'Tactile Editorial Motion & Accessibility',
    detail:
      'Hardware-accelerated motion values, zero-rerender hover surfaces, and WCAG 2.2 AA semantic landmarks.',
  },
];

export function About() {
  const [activePillarId, setActivePillarId] = useState(spotlightPillars[0].id);
  const [reelOpen, setReelOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState(reelChapters[0].id);

  const activePillar =
    spotlightPillars.find((p) => p.id === activePillarId) ?? spotlightPillars[0];

  useEffect(() => {
    if (!reelOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setReelOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [reelOpen]);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Centered Editorial Statement */}
      <div className="mx-auto max-w-4xl text-center">
        <p className="font-handwriting text-3xl font-bold text-[#059669] dark:text-emerald-400 sm:text-4xl">
          What drives me
        </p>
        <h2
          id="about-heading"
          className="mt-2 text-3xl font-extrabold uppercase leading-[1.03] tracking-[-0.035em] text-zinc-950 dark:text-zinc-50 sm:text-5xl lg:text-6xl"
        >
          {siteConfig.headlineBanner}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
          {siteConfig.bio}
        </p>
      </div>

      {/* Clean 3-Pillar Interactive Card/Pill Row */}
      <div className="mt-10">
        <div
          role="tablist"
          aria-label="Core engineering pillars"
          className="grid grid-cols-1 gap-3 md:grid-cols-3"
        >
          {spotlightPillars.map((pillar, idx) => {
            const isSelected = pillar.id === activePillarId;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActivePillarId(pillar.id)}
                className={`group flex flex-col items-start rounded-2xl border p-5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 ${
                  isSelected
                    ? 'border-[#059669]/40 bg-white shadow-tactile-card dark:border-emerald-500/40 dark:bg-[#121215]'
                    : 'border-zinc-200/80 bg-zinc-50/70 hover:border-zinc-300 hover:bg-white dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:hover:border-zinc-700 dark:hover:bg-[#121215]'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                      isSelected
                        ? 'bg-[#059669] text-white'
                        : 'bg-zinc-200/70 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                    }`}
                  >
                    {pillarIcons[idx]}
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#d97706] dark:text-amber-400">
                    {pillar.highlightMetric}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-zinc-950 dark:text-zinc-100">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-sm">
                  {pillar.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {pillar.tools.map((tool) => (
                    <span
                      key={tool}
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] ${
                        isSelected
                          ? 'bg-[#059669]/10 text-[#047857] dark:bg-emerald-500/15 dark:text-emerald-300'
                          : 'bg-zinc-200/60 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                      }`}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Width Deep Emerald (#059669) Rounded Showcase Block */}
      <div className="relative mt-8 overflow-hidden rounded-3xl bg-[#059669] p-6 text-white shadow-tactile-card sm:p-10 lg:p-12">
        {/* Subtle geometric surface accent inside color-block */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.16),transparent_45%),radial-gradient(circle_at_10%_90%,rgba(217,119,6,0.22),transparent_42%)]"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left copy + handle pill */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 font-mono text-xs font-medium text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#fbbf24]" />
              {showcaseHighlight.badge}
            </span>

            <p className="mt-4 font-handwriting text-3xl font-bold text-emerald-100 sm:text-4xl">
              {showcaseHighlight.title}
            </p>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-emerald-50/90 sm:text-base">
              {showcaseHighlight.description}
            </p>

            {/* Focused pillar readout */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-black/10 px-3.5 py-2 text-xs text-emerald-50">
              <CheckCircle2 className="h-4 w-4 text-[#fbbf24]" aria-hidden="true" />
              <span>
                Currently spotlighting:{' '}
                <strong className="font-semibold text-white">
                  {activePillar.title}
                </strong>
              </span>
            </div>

            {/* Stats + Handle Pill */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={showcaseHighlight.handleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#047857] shadow-sm transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#059669] sm:text-sm"
              >
                <span>{showcaseHighlight.handle}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="flex flex-wrap items-center gap-4 border-l border-white/25 pl-4">
                {showcaseHighlight.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col">
                    <span className="font-mono text-sm font-bold text-white">
                      {stat.value}
                    </span>
                    <span className="text-[11px] text-emerald-100/85">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Stylized Interactive Preview Card / Play-Reel Trigger */}
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => setReelOpen(true)}
              aria-label="Open interactive engineering reel preview"
              className="group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/25 bg-zinc-950/25 p-5 text-left backdrop-blur-md transition-all hover:border-white/45 hover:bg-zinc-950/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#059669] sm:p-6"
            >
              {/* Stylized Window Bar */}
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]" />
                </div>
                <span className="font-mono text-[11px] text-emerald-100/90">
                  {showcaseHighlight.duration}
                </span>
              </div>

              {/* Stylized Schematic Bars + Center Play Button */}
              <div className="relative my-7 flex flex-col items-center justify-center py-4">
                <div
                  aria-hidden="true"
                  className="mb-5 grid w-full max-w-xs grid-cols-3 gap-2 opacity-60"
                >
                  <div className="h-2 rounded-full bg-white/40" />
                  <div className="h-2 rounded-full bg-[#fbbf24]/80" />
                  <div className="h-2 rounded-full bg-white/30" />
                </div>

                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#059669] shadow-lg transition-transform duration-200 group-hover:scale-105">
                  <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                </span>

                <span className="mt-4 text-sm font-semibold text-white">
                  Preview Build Walkthrough
                </span>
                <span className="mt-0.5 text-xs text-emerald-100/85">
                  Interactive 3-chapter architecture & UI reel
                </span>
              </div>

              {/* Bottom Strip */}
              <div className="flex items-center justify-between border-t border-white/15 pt-3 text-xs text-emerald-50/90">
                <span className="font-mono">YOUR_SHOWCASE_REEL.MP4</span>
                <span className="inline-flex items-center gap-1 font-semibold text-white">
                  Open <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Reel Preview Modal */}
      <AnimatePresence>
        {reelOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="reel-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReelOpen(false)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-[#121215]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-handwriting text-2xl font-bold text-[#059669] dark:text-emerald-400">
                    Interactive Walkthrough
                  </p>
                  <h3
                    id="reel-modal-title"
                    className="text-xl font-extrabold text-zinc-950 dark:text-zinc-50"
                  >
                    Engineering & Craft Highlights
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setReelOpen(false)}
                  aria-label="Close walkthrough modal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-2.5">
                {reelChapters.map((chapter) => {
                  const selected = chapter.id === activeChapter;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => setActiveChapter(chapter.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                        selected
                          ? 'border-[#059669]/40 bg-[#059669]/[0.06] dark:border-emerald-500/40 dark:bg-emerald-500/10'
                          : 'border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-zinc-950 dark:text-zinc-100">
                          {chapter.title}
                        </span>
                        <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                          {chapter.time}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {chapter.detail}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-zinc-200 pt-4 dark:border-zinc-800">
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  Ready for your demo video or Loom embed
                </span>
                <a
                  href="#projects"
                  onClick={() => setReelOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#059669] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#047857]"
                >
                  <span>Jump to Projects</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
