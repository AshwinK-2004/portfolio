'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories } from '@/data/portfolioData';
import { Badge } from '@/components/ui/Badge';
import { Layout, Server, Database, Cpu, CheckCircle2 } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  layout: <Layout className="w-4 h-4 text-emerald-500" />,
  server: <Server className="w-4 h-4 text-indigo-500" />,
  database: <Database className="w-4 h-4 text-teal-500" />,
  cpu: <Cpu className="w-4 h-4 text-amber-500" />,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...skillCategories.map((c) => c.category)];

  const filteredCategories =
    selectedCategory === 'All'
      ? skillCategories
      : skillCategories.filter((c) => c.category === selectedCategory);

  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-20 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <span className="text-xs font-semibold tracking-wider uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
          Technical Arsenal
        </span>
        <h2 id="skills-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mt-3">
          Technologies & Competencies
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 max-w-lg mx-auto">
          Battle-tested libraries, distributed runtimes, and engineering practices used across production environments.
        </p>
      </div>

      {/* Filter Tabs */}
      <div role="tablist" aria-label="Skills categories" className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(cat)}
              className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${
                isSelected
                  ? 'text-white'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-100/80 dark:bg-zinc-900/60 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800'
              }`}
            >
              {isSelected && (
                <motion.div
                  layoutId="activeSkillTab"
                  className="absolute inset-0 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/30 -z-10"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              {cat}
            </button>
          );
        })}
      </div>

      {/* Skills Group Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredCategories.map((group) => (
            <motion.div
              key={group.category}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="p-6 rounded-2xl bg-zinc-50/80 dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-zinc-200/80 dark:border-zinc-800/80">
                  <div className="p-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800">
                    {categoryIcons[group.icon] || <Cpu className="w-4 h-4 text-emerald-500" />}
                  </div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 text-base">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                        skill.highlight
                          ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                          : 'bg-white dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700/60'
                      }`}
                    >
                      {skill.highlight && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
                      <span>{skill.name}</span>
                      <span className="text-[10px] text-zinc-600 dark:text-zinc-400 ml-1 font-mono">
                        ({skill.level})
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
