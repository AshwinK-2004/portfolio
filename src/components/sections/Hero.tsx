'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { siteConfig, socialLinks, keyMetrics } from '@/data/portfolioData';
import { ArrowDown, Github, Linkedin, Twitter, Mail, Sparkles, Terminal } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  github: <Github className="w-4 h-4" />,
  linkedin: <Linkedin className="w-4 h-4" />,
  twitter: <Twitter className="w-4 h-4" />,
  mail: <Mail className="w-4 h-4" />,
};

export function Hero() {
  return (
    <section id="hero" aria-label="Introduction and Overview" className="relative min-h-[90vh] flex flex-col justify-center items-center text-center pt-28 pb-16 px-4 max-w-4xl mx-auto">
      {/* Background ambient glow circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[350px] bg-gradient-to-tr from-emerald-500/10 via-indigo-500/10 to-transparent blur-3xl rounded-full -z-10"
      />

      {/* Availability Status Badge */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100/90 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/80 text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-6 shadow-sm"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span>{siteConfig.statusBadge}</span>
      </motion.div>

      {/* Avatar / Visual Anchor */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1, type: 'spring', stiffness: 200 }}
        className="relative mb-6"
      >
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-emerald-500 via-indigo-500 to-emerald-400 shadow-xl shadow-emerald-500/10">
          <div className="w-full h-full rounded-full bg-zinc-100 dark:bg-[#121215] flex items-center justify-center text-zinc-800 dark:text-zinc-200">
            <Terminal className="w-10 h-10 text-emerald-500" />
          </div>
        </div>
      </motion.div>

      {/* Main Title & Role */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-4xl sm:text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4"
      >
        Hi, I&apos;m <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-500 bg-clip-text text-transparent">{siteConfig.name}</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-lg sm:text-xl font-medium text-zinc-700 dark:text-zinc-300 max-w-2xl mb-4 leading-relaxed"
      >
        {siteConfig.title}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 max-w-xl mb-8 leading-relaxed"
      >
        {siteConfig.tagline}
      </motion.p>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="flex flex-wrap items-center justify-center gap-3 mb-10"
      >
        <a
          href="#projects"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 shadow-md transition-all hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        >
          <span>Explore Work</span>
          <ArrowDown className="w-4 h-4" />
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-zinc-100 dark:bg-zinc-800/80 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700/80 transition-all hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        >
          <span>Get in Touch</span>
        </a>
      </motion.div>

      {/* Social Links Row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="flex items-center gap-3 mb-14"
      >
        {socialLinks.map((social) => (
          <a
            key={social.platform}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className="p-2.5 rounded-full bg-zinc-100 dark:bg-zinc-800/70 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-emerald-500 dark:hover:text-emerald-400 border border-zinc-200 dark:border-zinc-700/60 transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
          >
            {iconMap[social.icon] || <Sparkles className="w-4 h-4" />}
          </a>
        ))}
      </motion.div>

      {/* Key Metrics Strip */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 p-5 rounded-2xl bg-zinc-50/80 dark:bg-zinc-900/40 border border-zinc-200/80 dark:border-zinc-800/80 backdrop-blur-sm"
      >
        {keyMetrics.map((metric, idx) => (
          <div key={idx} className="flex flex-col items-center p-2 text-center">
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 font-mono">
              {metric.value}
            </span>
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 mt-1">
              {metric.label}
            </span>
            {metric.description && (
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 hidden sm:block">
                {metric.description}
              </span>
            )}
          </div>
        ))}
      </motion.div>
    </section>
  );
}
