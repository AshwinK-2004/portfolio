'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { siteConfig, philosophyQuote } from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/SectionHeading';

const principles = [
  {
    title: 'Systems-first mindset',
    description:
      'Prioritizing architectural clarity, failure isolation, and measurable latency over premature complexity.',
  },
  {
    title: 'Strict type soundness',
    description:
      'Leveraging end-to-end typed contracts between databases, services, and frontends for robust releases.',
  },
  {
    title: 'Tactile polish and craft',
    description:
      'Treating responsiveness, WCAG accessibility, and fluid micro-interactions as first-class citizens.',
  },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="px-6 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="about-heading"
              index="02"
              eyebrow="Profile"
              title={
                <>
                  Systems first.
                  <br />
                  <span className="italic text-emerald-600 dark:text-emerald-400">
                    Surface second.
                  </span>
                </>
              }
              description="A working note on how I approach product engineering, from architecture to the last interaction."
            />
          </div>
        </div>

        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-lg leading-relaxed text-zinc-700 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.7] first-letter:text-emerald-500 dark:text-zinc-300">
              {siteConfig.bio}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Based in{' '}
              <span className="font-medium text-zinc-900 dark:text-zinc-200">
                {siteConfig.location}
              </span>
              , I bridge heavy distributed backends and intuitive, accessible
              interfaces. The best engineering solutions do not just hold up under
              load; they feel responsive, effortless, and dependable for every user.
            </p>
          </motion.div>

          <div className="mt-12 border-y border-zinc-200 dark:border-zinc-800">
            {principles.map((principle, idx) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="grid gap-3 border-b border-zinc-200 py-6 last:border-b-0 dark:border-zinc-800 sm:grid-cols-[3rem_1fr]"
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {principle.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {principle.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.blockquote
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="mt-12 border-l-2 border-emerald-500 pl-6"
          >
            <p className="font-display text-2xl italic leading-snug text-zinc-800 dark:text-zinc-200 sm:text-3xl">
              &ldquo;{philosophyQuote.prefix} {philosophyQuote.highlightA}{' '}
              {philosophyQuote.midfix} {philosophyQuote.highlightB}&rdquo;
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
              — <cite className="not-italic">{philosophyQuote.author}</cite>
            </p>
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
