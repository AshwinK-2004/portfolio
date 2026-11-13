'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { experienceTimeline } from '@/data/portfolioData';
import { Badge } from '@/components/ui/Badge';
import { Briefcase, GraduationCap, Users, MapPin, Calendar } from 'lucide-react';

export function Experience() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Work' | 'Education' | 'Community'>('All');

  const filteredItems =
    activeFilter === 'All'
      ? experienceTimeline
      : experienceTimeline.filter((item) => item.type === activeFilter);

  const filterTabs: Array<'All' | 'Work' | 'Education' | 'Community'> = ['All', 'Work', 'Education', 'Community'];

  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-20 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <span className="text-xs font-semibold tracking-wider uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
          Career & Education
        </span>
        <h2 id="experience-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mt-3">
          Milestones & Experience
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 max-w-lg mx-auto">
          A timeline of professional engineering leadership, formal computer science education, and community initiatives.
        </p>
      </div>

      {/* Filter Tabs */}
      <div role="tablist" aria-label="Experience filters" className="flex justify-center gap-2 mb-12">
        {filterTabs.map((tab) => (
          <button
            key={tab}
            role="tab"
            aria-selected={activeFilter === tab}
            onClick={() => setActiveFilter(tab)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${
              activeFilter === tab
                ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-sm'
                : 'text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/60 hover:bg-zinc-200 dark:hover:bg-zinc-700/60'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Vertical Timeline */}
      <div className="relative pl-6 sm:pl-8 border-l-2 border-zinc-200 dark:border-zinc-800 space-y-12">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => {
            const isWork = item.type === 'Work';
            const isEdu = item.type === 'Education';

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative group"
              >
                {/* Node circle on timeline */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1 flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-[#121215] border-2 border-emerald-500 shadow-md shadow-emerald-500/10">
                  {isWork ? (
                    <Briefcase className="w-3.5 h-3.5 text-emerald-500" />
                  ) : isEdu ? (
                    <GraduationCap className="w-3.5 h-3.5 text-indigo-500" />
                  ) : (
                    <Users className="w-3.5 h-3.5 text-teal-500" />
                  )}
                </div>

                {/* Content Box */}
                <div className="p-6 rounded-2xl bg-zinc-50/80 dark:bg-[#121215] border border-zinc-200 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
                      <Calendar className="w-3 h-3" />
                      {item.period}
                    </span>
                    <span className="text-xs font-medium text-zinc-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {item.location}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                    {item.role}
                  </h3>
                  <h4 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-3">
                    {item.companyOrInstitution}
                  </h4>

                  <ul className="space-y-1.5 mb-4 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                    {item.description.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span className="text-emerald-500 font-bold mt-0.5">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-200/60 dark:border-zinc-800/60">
                    {item.badges.map((badge) => (
                      <Badge key={badge} variant="outline" size="sm">
                        {badge}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
