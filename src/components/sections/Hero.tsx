'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { siteConfig, socialLinks, keyMetrics } from '@/data/portfolioData';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { TiltCard } from '@/components/ui/TiltCard';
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

function HeroPortraitFallback() {
  return (
    <>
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
          <Terminal
            className="h-3.5 w-3.5 text-[#047857] dark:text-emerald-400"
            aria-hidden="true"
          />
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
  );
}

export function Hero() {
  const [portraitError, setPortraitError] = useState(false);
  const [portraitLoaded, setPortraitLoaded] = useState(false);
  const portraitCardRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: portraitCardRef,
    offset: ['start end', 'end start'],
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  useEffect(() => {
    if (
      portraitImgRef.current?.complete &&
      portraitImgRef.current.naturalWidth > 0
    ) {
      setPortraitLoaded(true);
    }
  }, []);

  return (
    <section
      id="hero"
      aria-label="Introduction and overview"
      className="relative mx-auto max-w-6xl scroll-mt-28 px-4 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-36 lg:px-8 lg:pb-28"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Editorial Intro + Social Glass Row + 2-Col Metric Strip + Availability Panel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <p className="font-handwriting text-3xl font-bold text-[#047857] dark:text-emerald-400 sm:text-4xl">
            {siteConfig.greeting}
          </p>

          <h1 className="text-display-hero mt-2 font-extrabold text-zinc-950 dark:text-zinc-50">
            {siteConfig.name}
          </h1>

          <p className="mt-4 text-sm font-semibold tracking-tight text-zinc-800 dark:text-zinc-200 sm:text-base">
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
                  className="glass-pill inline-flex h-11 w-11 items-center justify-center rounded-full text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#047857]/40 hover:text-[#047857] active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 dark:text-zinc-300 dark:hover:text-emerald-400 dark:focus-visible:ring-offset-zinc-950"
                >
                  {iconMap[social.icon] || (
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  )}
                </a>
              );
            })}

            <MagneticButton className="ml-1">
              <a
                href="#projects"
                className="btn-primary group/cta px-5 py-2.5 text-sm"
              >
                <span className="inline-grid overflow-hidden align-top">
                  <span className="col-start-1 row-start-1 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:-translate-y-full">
                    Explore projects
                  </span>
                  <span
                    aria-hidden="true"
                    className="col-start-1 row-start-1 translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-y-0"
                  >
                    Explore projects
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </MagneticButton>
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
          <div className="mt-7 max-w-xl rounded-2xl border border-[#047857]/25 bg-[#047857]/[0.05] p-4 shadow-tactile-card backdrop-blur-md transition-shadow duration-300 hover:shadow-tactile-card-hover dark:border-emerald-500/30 dark:bg-emerald-950/25 dark:shadow-tactile-card-dark dark:hover:shadow-tactile-card-hover-dark">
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

        {/* Right Column: Clean Static Portrait Card + 3 Status Pills Below */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.06, ease: 'easeOut' }}
          className="mx-auto w-full max-w-[410px] lg:col-span-5 lg:ml-auto lg:mr-0"
        >
          <div ref={portraitCardRef} className="relative">
            <TiltCard className="relative z-10 rounded-3xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-zinc-200/80 bg-white/75 p-3 shadow-tactile-card backdrop-blur-xl transition-shadow duration-300 hover:shadow-tactile-card-hover dark:border-white/10 dark:bg-zinc-900/65 dark:shadow-tactile-card-dark dark:hover:shadow-tactile-card-hover-dark">
                <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#dce4e9] dark:bg-[#0f172a]">
                  {!portraitError ? (
                    <>
                      {!portraitLoaded && (
                        <div
                          aria-hidden="true"
                          className="skeleton-shimmer pointer-events-none absolute inset-0 z-10 motion-reduce:animate-none"
                        />
                      )}
                      <motion.div
                        style={prefersReducedMotion ? undefined : { y: portraitParallaxY }}
                        className="absolute -inset-y-4 inset-x-0 will-change-transform"
                      >
                        <Image
                          ref={portraitImgRef}
                          src={siteConfig.portraitUrl}
                          alt={`${siteConfig.name} portrait`}
                          fill
                          priority
                          sizes="(max-width: 1024px) 410px, 390px"
                          className={`object-cover object-[center_18%] transition-opacity duration-300 ${
                            portraitLoaded ? 'opacity-100' : 'opacity-0'
                          }`}
                          onLoad={() => setPortraitLoaded(true)}
                          onError={() => {
                            setPortraitError(true);
                            setPortraitLoaded(true);
                          }}
                        />
                      </motion.div>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-zinc-950/30 via-transparent to-transparent"
                      />
                    </>
                  ) : (
                    <HeroPortraitFallback />
                  )}
                </div>
              </div>
            </TiltCard>

            {/* Bottom-right corner status CTA pill */}
            <a
              href="#contact"
              aria-label="Open contact section to connect"
              className="glass-pill group/badge absolute bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-zinc-900 transition-all hover:-translate-y-0.5 hover:text-[#047857] active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] dark:text-zinc-100 dark:hover:text-emerald-400"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#047857] opacity-60 dark:bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#047857] dark:bg-emerald-400" />
              </span>
              <span>{siteConfig.statusBadge}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/badge:-translate-y-0.5 group-hover/badge:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* 3 Profile Highlight Pills cleanly below the portrait card */}
          <div
            role="group"
            aria-label="Quick profile highlights"
            className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start"
          >
            {siteConfig.heroStatusPills.map((pill, idx) => (
              <div
                key={pill}
                className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200"
              >
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                    idx === 1
                      ? 'bg-[#b45309] dark:bg-amber-400'
                      : 'bg-[#047857] dark:bg-emerald-400'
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
