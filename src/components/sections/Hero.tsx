'use client';

import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { siteConfig, socialLinks, keyMetrics } from '@/data/portfolioData';
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Sparkles,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  github: <Github className="h-3.5 w-3.5" />,
  linkedin: <Linkedin className="h-3.5 w-3.5" />,
  twitter: <Twitter className="h-3.5 w-3.5" />,
  mail: <Mail className="h-3.5 w-3.5" />,
};

const nameParts = siteConfig.name.trim().split(/\s+/);
const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : '';
const firstName =
  nameParts.length > 1 ? nameParts.slice(0, -1).join(' ') : siteConfig.name;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 140, damping: 20 },
  },
};

export function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction and overview"
      className="relative px-6 pb-20 pt-28 sm:px-8 lg:px-12 lg:pb-28 lg:pt-32"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          <motion.div
            variants={item}
            className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-400"
          >
            <span>01</span>
            <span aria-hidden="true" className="h-px w-10 bg-emerald-500/40" />
            <span>Portfolio / 2026</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-[clamp(3.75rem,10vw,7.5rem)] leading-[0.88] tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            {firstName}
            {lastName ? (
              <>
                {' '}
                <span className="italic text-emerald-600 dark:text-emerald-400">
                  {lastName}
                </span>
              </>
            ) : null}
            <span className="text-emerald-500">.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500 dark:text-zinc-400 sm:text-[11px]"
          >
            {siteConfig.title}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-4 max-w-md text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-lg"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-500/20 transition-colors hover:bg-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
              <span>Explore work</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-white/60 px-5 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:border-zinc-700 dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-white/[0.06]"
            >
              <span>Start a conversation</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {socialLinks.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="group inline-flex items-center gap-2 border-b border-transparent pb-1 text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500 transition-colors hover:border-emerald-500/50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-zinc-400 dark:hover:text-emerald-400"
              >
                {iconMap[social.icon] || <Sparkles className="h-3.5 w-3.5" />}
                <span>{social.platform}</span>
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.aside
          variants={item}
          initial="hidden"
          animate="visible"
          aria-label="Profile summary"
          className="lg:col-span-5 lg:pl-4"
        >
          <div className="relative border border-zinc-200 bg-white/50 p-6 dark:border-zinc-800 dark:bg-white/[0.02] sm:p-8">
            <span
              aria-hidden="true"
              className="absolute -left-px -top-px h-2 w-2 border-l border-t border-emerald-500/60"
            />
            <span
              aria-hidden="true"
              className="absolute -right-px -top-px h-2 w-2 border-r border-t border-emerald-500/60"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-px -left-px h-2 w-2 border-b border-l border-emerald-500/60"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-px -right-px h-2 w-2 border-b border-r border-emerald-500/60"
            />

            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-400">
                Dossier
              </span>
              <span className="inline-flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-400">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                {siteConfig.statusBadge}
              </span>
            </div>

            <dl className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
              <div className="grid grid-cols-[72px_1fr] gap-4 py-3">
                <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-400">
                  Base
                </dt>
                <dd className="text-sm text-zinc-700 dark:text-zinc-300">
                  {siteConfig.location}
                </dd>
              </div>
              <div className="grid grid-cols-[72px_1fr] gap-4 py-3">
                <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-400">
                  Focus
                </dt>
                <dd className="text-sm text-zinc-700 dark:text-zinc-300">
                  {siteConfig.availability}
                </dd>
              </div>
              <div className="grid grid-cols-[72px_1fr] gap-4 py-3">
                <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-400">
                  Email
                </dt>
                <dd className="truncate text-sm">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-zinc-700 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-emerald-600 dark:text-zinc-300 dark:decoration-zinc-700 dark:hover:text-emerald-400"
                  >
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800">
              {keyMetrics.map((metric) => (
                <div key={metric.label} className="bg-[#fbfbfa] p-4 dark:bg-[#09090b]">
                  <p className="font-display text-3xl leading-none tracking-tight text-zinc-900 dark:text-zinc-50">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 text-[9px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                    {metric.label}
                  </p>
                  {metric.description ? (
                    <p className="mt-1 text-[10px] leading-snug text-zinc-400 dark:text-zinc-500">
                      {metric.description}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-zinc-800 transition-colors hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-zinc-200 dark:hover:text-emerald-400"
            >
              <span>Start a conversation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
