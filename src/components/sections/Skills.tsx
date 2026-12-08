'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="px-6 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="skills-heading"
              index="03"
              eyebrow="Capabilities"
              title={
                <>
                  The toolkit,
                  <br />
                  <span className="italic text-emerald-600 dark:text-emerald-400">
                    in practice.
                  </span>
                </>
              }
              description="Technologies and practices used across production systems, organized by where they do the work."
            />
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-zinc-200 dark:border-zinc-800">
            {skillCategories.map((group, idx) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="grid gap-4 border-b border-zinc-200 py-6 dark:border-zinc-800 sm:grid-cols-[170px_1fr] sm:gap-6"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 font-mono text-[10px] tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {group.category}
                    </h3>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-400 dark:text-zinc-500">
                      {group.skills.length} entries
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-2.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`inline-flex items-baseline gap-1.5 border-b pb-1 text-xs ${
                        skill.highlight
                          ? 'border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                          : 'border-zinc-200 text-zinc-600 dark:border-zinc-800 dark:text-zinc-400'
                      }`}
                    >
                      <span>{skill.name}</span>
                      <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-zinc-400 dark:text-zinc-500">
                        {skill.level}
                      </span>
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
