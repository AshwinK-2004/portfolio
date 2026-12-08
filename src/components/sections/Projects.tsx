'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '@/data/portfolioData';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ExternalLink, Github, TrendingUp } from 'lucide-react';

const spans = [
  'md:col-span-7',
  'md:col-span-5 md:mt-16',
  'md:col-span-5',
  'md:col-span-7 md:mt-12',
];

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="px-6 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="projects-heading"
          index="04"
          eyebrow="Selected work"
          title={
            <>
              Built to hold up
              <br />
              <span className="italic text-emerald-600 dark:text-emerald-400">
                under load.
              </span>
            </>
          }
          description="A selection of end-to-end architectures, distributed services, and high-fidelity interfaces built for scale."
        />

        <div className="mt-12 grid items-start gap-6 md:grid-cols-12">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (idx % 2) * 0.08 }}
              className={`h-full ${spans[idx % spans.length]}`}
            >
              <SpotlightCard className="group h-full">
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
                    <span>
                      {String(idx + 1).padStart(2, '0')} / {project.year}
                    </span>
                    {project.featured ? (
                      <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                        <span className="h-1 w-1 rounded-full bg-emerald-500" />
                        Featured
                      </span>
                    ) : (
                      <span>{project.role}</span>
                    )}
                  </div>

                  <h3 className="mt-5 font-display text-2xl leading-tight tracking-tight text-zinc-900 transition-colors group-hover:text-emerald-600 dark:text-zinc-50 dark:group-hover:text-emerald-400 sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.description}
                  </p>

                  {project.metrics ? (
                    <p className="mt-4 inline-flex items-center gap-2 border-l border-emerald-500/50 pl-3 font-mono text-[10px] uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      <TrendingUp className="h-3 w-3" />
                      {project.metrics}
                    </p>
                  ) : null}

                  <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400 dark:text-zinc-500">
                    {project.tags.map((tag) => (
                      <span key={tag}>#{tag}</span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-4 border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-400 dark:text-zinc-500">
                      {project.role}
                    </span>
                    <div className="flex items-center gap-4">
                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View live demo of ${project.title}`}
                          className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-700 transition-colors hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-zinc-300 dark:hover:text-emerald-400"
                        >
                          Live
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : null}
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View source code for ${project.title}`}
                          className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500 transition-colors hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-zinc-400 dark:hover:text-emerald-400"
                        >
                          <Github className="h-3.5 w-3.5" />
                          Source
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
