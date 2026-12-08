'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { experienceTimeline } from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/SectionHeading';

type Filter = 'All' | 'Work' | 'Education' | 'Community';

const filterTabs: Filter[] = ['All', 'Work', 'Education', 'Community'];

export function Experience() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All');

  const filteredItems =
    activeFilter === 'All'
      ? experienceTimeline
      : experienceTimeline.filter((item) => item.type === activeFilter);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="px-6 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="experience-heading"
              index="05"
              eyebrow="Record"
              title={
                <>
                  A record of
                  <br />
                  <span className="italic text-emerald-600 dark:text-emerald-400">
                    building and learning.
                  </span>
                </>
              }
              description="Professional engineering leadership, formal computer science education, and community initiatives."
            />
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="flex flex-wrap gap-5 border-b border-zinc-200 pb-3 dark:border-zinc-800">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                aria-pressed={activeFilter === tab}
                className={`border-b-2 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  activeFilter === tab
                    ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                    : 'border-transparent text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div>
            {filteredItems.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="grid gap-3 border-b border-zinc-200 py-7 dark:border-zinc-800 sm:grid-cols-[120px_1fr] sm:gap-6"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                    {entry.period}
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400 dark:text-zinc-500">
                    {entry.type}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl leading-tight text-zinc-900 dark:text-zinc-50">
                      {entry.role}
                    </h3>
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400 dark:text-zinc-500">
                      {entry.location}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {entry.companyOrInstitution}
                  </p>

                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-sm">
                    {entry.description.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className="flex gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-px w-3 shrink-0 bg-emerald-500/60"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                    {entry.badges.map((badge) => (
                      <span
                        key={badge}
                        className="border border-zinc-200 px-2 py-0.5 dark:border-zinc-800"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
