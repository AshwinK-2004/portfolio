'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories } from '@/data/portfolioData';
import { TextReveal } from '@/components/ui/TextReveal';
import { TechMarquee } from '@/components/ui/TechMarquee';
import { Code2, Server, Cpu, CheckCircle2 } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  code: <Code2 className="h-4 w-4 text-[#047857] dark:text-emerald-400" aria-hidden="true" />,
  server: <Server className="h-4 w-4 text-[#b45309] dark:text-amber-400" aria-hidden="true" />,
  cpu: <Cpu className="h-4 w-4 text-[#047857] dark:text-emerald-400" aria-hidden="true" />,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', ...skillCategories.map((c) => c.category)];

  const filteredCategories =
    selectedCategory === 'All'
      ? skillCategories
      : skillCategories.filter((c) => c.category === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl scroll-mt-28 px-4 py-20 sm:px-6 md:py-28 lg:px-8 lg:py-32"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="group/heading pointer-events-none w-fit">
          <p className="pointer-events-auto w-fit font-handwriting text-3xl font-bold text-[#047857] transition-[letter-spacing,transform] duration-300 ease-out group-hover/heading:-translate-y-0.5 group-hover/heading:tracking-[0.02em] dark:text-emerald-400 sm:text-4xl">
            Core technical stack
          </p>
          <TextReveal className="mt-1">
            <h2
              id="skills-heading"
              className="text-section-heading pointer-events-auto inline-block font-extrabold text-zinc-950 transition-[letter-spacing,transform] duration-300 ease-out group-hover/heading:translate-x-0.5 group-hover/heading:tracking-[-0.015em] dark:text-zinc-50"
            >
              Skills
            </h2>
          </TextReveal>
        </div>

        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-all active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 sm:text-sm ${
                  isSelected
                    ? 'text-white dark:text-zinc-950'
                    : 'border border-zinc-200/90 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeSkillFilterPill"
                    className="absolute inset-0 -z-10 rounded-full bg-zinc-950 shadow-sm dark:bg-white"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Seamless Infinite Tech Stack Marquee */}
      <TechMarquee />

      {/* Proportional Bento Grid on desktop (Languages 5 / Web 4 / AI 3) */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {filteredCategories.map((group) => {
            const spanClass =
              selectedCategory !== 'All'
                ? 'md:col-span-2 lg:col-span-12'
                : group.category === 'Languages'
                ? 'lg:col-span-5'
                : group.category === 'Web & Backend'
                ? 'lg:col-span-4'
                : 'md:col-span-2 lg:col-span-3';

            return (
              <motion.div
                key={group.category}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className={`tactile-surface flex h-full flex-col rounded-2xl p-6 transition-shadow duration-300 hover:shadow-tactile-card-hover dark:hover:shadow-tactile-card-hover-dark ${spanClass}`}
              >
                <div className="mb-4 flex items-center justify-between gap-2.5 border-b border-zinc-200/80 pb-3 dark:border-zinc-800">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-xl bg-zinc-100 p-2 dark:bg-zinc-800">
                      {categoryIcons[group.icon] || (
                        <Cpu className="h-4 w-4 text-[#047857] dark:text-emerald-400" aria-hidden="true" />
                      )}
                    </span>
                    <h3 className="text-base font-bold text-zinc-950 dark:text-zinc-100">
                      {group.category}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    {group.skills.length} items
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-[#047857] dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-[#047857] dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{skill.name}</span>
                      {skill.level && (
                        <span className="font-mono text-xs text-[#047857]/80 dark:text-emerald-300/80">
                          ({skill.level})
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
