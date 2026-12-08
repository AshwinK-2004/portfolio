'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '@/data/portfolioData';
import { ProjectCategory } from '@/types/portfolio';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { Badge } from '@/components/ui/Badge';
import { ArrowUpRight, Github, TrendingUp } from 'lucide-react';

type FilterOption = 'All' | ProjectCategory;

const filterOptions: FilterOption[] = ['All', 'Full-Stack', 'AI / ML', 'Hardware'];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Editorial Section Header + Filter Pills */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-handwriting text-3xl font-bold text-[#059669] dark:text-emerald-400 sm:text-4xl">
            Selected engineering &amp; AI builds
          </p>
          <h2
            id="projects-heading"
            className="mt-1 text-3xl font-extrabold tracking-[-0.03em] text-zinc-950 dark:text-zinc-50 sm:text-5xl"
          >
            Projects
          </h2>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2"
        >
          {filterOptions.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 sm:text-sm ${
                  isSelected
                    ? 'text-white dark:text-zinc-950'
                    : 'border border-zinc-200/90 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeProjectFilterPill"
                    className="absolute inset-0 -z-10 rounded-full bg-zinc-950 shadow-sm dark:bg-white"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-Column SpotlightCard Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => {
            const previewGradient =
              project.previewAccent === 'emerald'
                ? 'from-emerald-50 via-[#fafafa] to-emerald-100/60 dark:from-emerald-950/40 dark:via-zinc-900 dark:to-emerald-900/20'
                : project.previewAccent === 'amber'
                ? 'from-amber-50 via-[#fafafa] to-amber-100/60 dark:from-amber-950/35 dark:via-zinc-900 dark:to-amber-900/20'
                : 'from-zinc-100 via-[#fafafa] to-zinc-200/50 dark:from-zinc-900 dark:via-[#141418] dark:to-zinc-800/40';

            const dotAccent =
              project.previewAccent === 'amber' ? 'bg-[#d97706]' : 'bg-[#059669]';

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.24 }}
                className="h-full"
              >
                <SpotlightCard
                  className="h-full"
                  contentClassName="p-5 sm:p-6 justify-between"
                >
                  <div>
                    {/* Crisp Visual Preview Frame */}
                    <div
                      className={`relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-zinc-200/80 bg-gradient-to-br p-4 dark:border-zinc-800/90 ${previewGradient}`}
                    >
                      {/* Architectural dot grid inside preview frame */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(9,9,11,0.08)_1px,transparent_1px)] [background-size:18px_18px] dark:bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)]"
                      />

                      <div className="relative z-10 flex h-full flex-col justify-between">
                        {/* Top preview chrome */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/90 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:text-zinc-300">
                            <span className={`h-1.5 w-1.5 rounded-full ${dotAccent}`} />
                            {project.category}
                          </span>
                          <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                            {project.year}
                          </span>
                        </div>

                        {/* Stylized interactive wireframe/mockup centerpiece */}
                        <div className="mx-auto my-2 w-full max-w-[85%] rounded-xl border border-zinc-200/90 bg-white/90 p-3 shadow-sm dark:border-zinc-700/70 dark:bg-zinc-900/90">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] font-semibold tracking-wider text-zinc-500 dark:text-zinc-400">
                              {project.previewLabel}
                            </span>
                            <div className="flex gap-1" aria-hidden="true">
                              <span className="h-1.5 w-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                              <span className={`h-1.5 w-1.5 rounded-full ${dotAccent}`} />
                            </div>
                          </div>
                          <div className="mt-2.5 space-y-1.5" aria-hidden="true">
                            <div className="h-2 w-3/4 rounded-full bg-zinc-200/90 dark:bg-zinc-800" />
                            <div className="grid grid-cols-3 gap-1.5">
                              <div className="h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800/80" />
                              <div className="h-7 rounded-lg bg-[#059669]/15 dark:bg-emerald-500/15" />
                              <div className="h-7 rounded-lg bg-[#d97706]/15 dark:bg-amber-500/15" />
                            </div>
                          </div>
                        </div>

                        {/* Bottom preview metric */}
                        {project.metrics ? (
                          <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-zinc-950/90 px-3 py-1 text-[11px] font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">
                            <TrendingUp
                              className="h-3 w-3 text-[#34d399] dark:text-[#059669]"
                              aria-hidden="true"
                            />
                            <span>{project.metrics}</span>
                          </div>
                        ) : (
                          <span />
                        )}
                      </div>
                    </div>

                    {/* Role + Title + Description */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {project.role}
                      </span>
                      {project.featured && (
                        <Badge variant="amber" size="sm">
                          Featured
                        </Badge>
                      )}
                    </div>

                    <h3 className="mt-2 text-lg font-bold tracking-tight text-zinc-950 transition-colors group-hover:text-[#059669] dark:text-zinc-50 dark:group-hover:text-emerald-400 sm:text-xl">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.description}
                    </p>

                    {/* Tech Stack Chips */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="default" size="sm">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Links (hides Live Demo cleanly when no live URL exists) */}
                  <div className="mt-6 flex items-center justify-between border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live demo for ${project.title}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#059669] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-emerald-400"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                        {project.category} • {project.year}
                      </span>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View GitHub repository for ${project.title}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-3.5 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-[#059669]/40 hover:bg-[#059669]/10 hover:text-[#047857] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] dark:border-zinc-800 dark:text-zinc-200 dark:hover:border-emerald-500/40 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-300"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View on GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
