'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { siteConfig, philosophyQuote } from '@/data/portfolioData';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { ShieldCheck, Cpu, Layers, Heart, Sparkles, Rocket } from 'lucide-react';

const principles = [
  {
    icon: <Cpu className="w-5 h-5 text-emerald-500" />,
    title: 'Systems-First Mindset',
    description: 'Prioritizing architectural clarity, failure isolation, and measurable latency over premature complexity.',
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-indigo-500" />,
    title: 'Strict Type Soundness',
    description: 'Leveraging end-to-end typed contracts between databases, microservices, and frontends for robust releases.',
  },
  {
    icon: <Layers className="w-5 h-5 text-teal-500" />,
    title: 'Tactile Polish & Craft',
    description: 'Treating responsiveness, WCAG accessibility, and fluid spring micro-interactions as first-class citizens.',
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 px-4 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="text-xs font-semibold tracking-wider uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
          Background & Philosophy
        </span>
        <h2 id="about-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mt-3">
          Behind the Code
        </h2>
      </div>

      {/* Main Bio Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <SpotlightCard className="p-1">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <span>Architecting Digital Products</span>
              <Sparkles className="w-4 h-4 text-emerald-500" />
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm sm:text-base">
              {siteConfig.bio}
            </p>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm sm:text-base">
              Based in <span className="text-zinc-900 dark:text-zinc-200 font-medium">{siteConfig.location}</span>, I bridge the gap between heavy distributed backend pipelines and intuitive, accessible user interfaces. I believe the best engineering solutions don&apos;t just function correctly under high load—they feel responsive, effortless, and dependable for every user.
            </p>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* Principles 3-col Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {principles.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
          >
            <div className="h-full p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="p-2 w-fit rounded-xl bg-white dark:bg-zinc-800 shadow-sm border border-zinc-200/50 dark:border-zinc-700/50 mb-3">
                {item.icon}
              </div>
              <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm mb-1.5">
                {item.title}
              </h4>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Philosophy Quote Banner with inline iconography chips */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-500/10 via-zinc-100 dark:via-zinc-900 to-indigo-500/10 border border-zinc-200 dark:border-zinc-800 text-center"
      >
        <blockquote className="text-lg sm:text-2xl font-medium tracking-tight text-zinc-800 dark:text-zinc-200 leading-snug">
          &ldquo;{philosophyQuote.prefix}{' '}
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-semibold text-base sm:text-xl align-middle mx-1">
            <Heart className="w-4 h-4 text-emerald-500" />
            {philosophyQuote.highlightA}
          </span>{' '}
          {philosophyQuote.midfix}{' '}
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-semibold text-base sm:text-xl align-middle mx-1">
            <Rocket className="w-4 h-4 text-indigo-500" />
            {philosophyQuote.highlightB}
          </span>
          &rdquo;
        </blockquote>
        <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mt-4">
          — {philosophyQuote.author}
        </p>
      </motion.div>
    </section>
  );
}
