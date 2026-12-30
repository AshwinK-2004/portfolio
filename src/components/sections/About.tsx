'use client';

import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  siteConfig,
  spotlightPillars,
  showcaseHighlight,
} from '@/data/portfolioData';
import { TextReveal } from '@/components/ui/TextReveal';
import {
  Play,
  ArrowUpRight,
  BrainCircuit,
  Server,
  Cpu,
  X,
  CheckCircle2,
} from 'lucide-react';

const pillarIcons = [
  <BrainCircuit key="ai" className="h-4 w-4" aria-hidden="true" />,
  <Server key="backend" className="h-4 w-4" aria-hidden="true" />,
  <Cpu key="hardware" className="h-4 w-4" aria-hidden="true" />,
];

export function About() {
  const [activePillarId, setActivePillarId] = useState(spotlightPillars[0].id);
  const [reelOpen, setReelOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState(
    showcaseHighlight.chapters[0]?.id ?? ''
  );
  const showcaseRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress: showcaseScrollProgress } = useScroll({
    target: showcaseRef,
    offset: ['start end', 'end start'],
  });
  const showcaseParallaxY = useTransform(showcaseScrollProgress, [0, 1], [-12, 12]);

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
      className="mx-auto max-w-6xl scroll-mt-28 px-4 py-20 sm:px-6 md:py-28 lg:px-8 lg:py-32"
    >
      {/* Asymmetric Sticky Split: Statement Anchor (Left) + Capability Pillars (Right) */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <div className="group/heading pointer-events-none w-fit">
            <p className="pointer-events-auto w-fit font-handwriting text-3xl font-bold text-[#047857] transition-[letter-spacing,transform] duration-300 ease-out group-hover/heading:-translate-y-0.5 group-hover/heading:tracking-[0.02em] dark:text-emerald-400 sm:text-4xl">
              What drives me
            </p>
            <TextReveal className="mt-2">
              <h2
                id="about-heading"
                className="text-display-banner pointer-events-auto inline-block font-extrabold text-zinc-950 transition-[letter-spacing,transform] duration-300 ease-out group-hover/heading:translate-x-0.5 group-hover/heading:tracking-[-0.02em] dark:text-zinc-50"
              >
                {siteConfig.headlineBanner}
              </h2>
            </TextReveal>
          </div>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            {siteConfig.bio}
          </p>

          {/* Live active pillar indicator */}
          <div className="tactile-surface mt-6 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs text-zinc-700 dark:text-zinc-300">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[#047857] dark:bg-emerald-400"
              aria-hidden="true"
            />
            <span>
              Focusing on:{' '}
              <strong className="font-semibold text-zinc-950 dark:text-zinc-50">
                {activePillar.title}
              </strong>
            </span>
          </div>
        </div>

        {/* Clean 3-Pillar Vertical Interactive Stack */}
        <div className="lg:col-span-7">
          <div
            role="tablist"
            aria-label="Core engineering pillars"
            className="flex flex-col gap-3.5"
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
                  className={`group flex flex-col items-start rounded-2xl border p-5 text-left transition-all active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 sm:p-6 ${
                    isSelected
                      ? 'border-[#047857]/40 bg-white/80 shadow-tactile-card backdrop-blur-xl dark:border-emerald-500/40 dark:bg-zinc-900/70 dark:shadow-tactile-card-dark'
                      : 'border-zinc-200/80 bg-white/50 backdrop-blur-md hover:border-zinc-300 hover:bg-white/80 dark:border-white/10 dark:bg-zinc-900/40 dark:hover:border-zinc-700 dark:hover:bg-zinc-900/65'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-[#047857] text-white'
                          : 'bg-zinc-200/70 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                      }`}
                    >
                      {pillarIcons[idx]}
                    </span>
                    <span className="font-mono text-xs font-medium text-[#b45309] dark:text-amber-400">
                      {pillar.highlightMetric}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-zinc-950 dark:text-zinc-100 sm:text-lg">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-sm">
                    {pillar.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {pillar.tools.map((tool) => (
                      <span
                        key={tool}
                        className={`rounded-full px-2.5 py-0.5 font-mono text-xs ${
                          isSelected
                            ? 'bg-[#047857]/10 text-[#047857] dark:bg-emerald-500/15 dark:text-emerald-300'
                            : 'bg-zinc-200/60 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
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
      </div>

      {/* Full-Width Deep Emerald (#047857) Showcase Block */}
      <div
        ref={showcaseRef}
        className="relative mt-12 overflow-hidden rounded-2xl bg-[#065f46] p-6 text-white shadow-tactile-card transition-shadow duration-300 hover:shadow-tactile-card-hover dark:bg-[#047857] dark:shadow-tactile-card-dark dark:hover:shadow-tactile-card-hover-dark sm:p-10 lg:mt-16 lg:p-12"
      >
        {/* Subtle geometric surface accent inside color-block */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { y: showcaseParallaxY }}
          className="pointer-events-none absolute -inset-4 will-change-transform bg-[radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.16),transparent_45%),radial-gradient(circle_at_10%_90%,rgba(217,119,6,0.22),transparent_42%)]"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left copy + handle pill */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-black/20 px-3.5 py-1 font-mono text-xs font-medium text-white backdrop-blur-sm">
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

            {/* Stats + Handle Pill (@AshwinK-2004 ↗) */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={showcaseHighlight.handleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/handle inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#065f46] shadow-sm transition-all hover:-translate-y-0.5 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#065f46] dark:text-[#047857] dark:focus-visible:ring-offset-[#047857] sm:text-sm"
              >
                <span>{showcaseHighlight.handle}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/handle:-translate-y-0.5 group-hover/handle:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <div className="flex flex-wrap items-center gap-4 sm:border-l sm:border-white/25 sm:pl-4">
                {showcaseHighlight.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col">
                    <span className="font-mono text-sm font-bold text-white">
                      {stat.value}
                    </span>
                    <span className="text-xs text-emerald-50">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Stylized Interactive Architecture Walkthrough Trigger */}
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => setReelOpen(true)}
              aria-label="Open interactive engineering architecture overview"
              className="group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/25 bg-zinc-950/25 p-5 text-left backdrop-blur-md transition-all hover:border-white/45 hover:bg-zinc-950/35 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#065f46] dark:focus-visible:ring-offset-[#047857] sm:p-6"
            >
              {/* Stylized Window Bar */}
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]" />
                </div>
                <span className="font-mono text-xs text-emerald-50">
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

                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#047857] shadow-lg transition-transform duration-200 group-hover:scale-105">
                  <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                </span>

                <span className="mt-4 text-sm font-semibold text-white">
                  Inspect System Highlights
                </span>
                <span className="mt-0.5 text-xs text-emerald-50">
                  Interactive overview of Backend, ML &amp; ESP32 builds
                </span>
              </div>

              {/* Bottom Strip */}
              <div className="flex items-center justify-between border-t border-white/15 pt-3 text-xs text-emerald-50/90">
                <span className="font-mono">{showcaseHighlight.fileLabel}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-white">
                  Open{' '}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Architecture Preview Modal */}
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
              className="w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-[#121215]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-handwriting text-2xl font-bold text-[#047857] dark:text-emerald-400">
                    Architecture Breakdown
                  </p>
                  <h3
                    id="reel-modal-title"
                    className="text-xl font-extrabold text-zinc-950 dark:text-zinc-50"
                  >
                    Selected System Highlights
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setReelOpen(false)}
                  aria-label="Close architecture overview modal"
                  className="btn-icon h-9 w-9"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-2.5">
                {showcaseHighlight.chapters.map((chapter) => {
                  const selected = chapter.id === activeChapter;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => setActiveChapter(chapter.id)}
                      className={`w-full rounded-xl border p-4 text-left transition-colors ${
                        selected
                          ? 'border-[#047857]/40 bg-[#047857]/[0.06] dark:border-emerald-500/40 dark:bg-emerald-500/10'
                          : 'border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-zinc-950 dark:text-zinc-100">
                          {chapter.title}
                        </span>
                        <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                          {chapter.tag}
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
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-link font-mono text-xs"
                >
                  github.com/AshwinK-2004 ↗
                </a>
                <a
                  href="#projects"
                  onClick={() => setReelOpen(false)}
                  className="btn-primary px-4 py-2 text-xs"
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
