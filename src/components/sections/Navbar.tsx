'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Menu, X, ArrowUpRight, CalendarDays } from 'lucide-react';
import { siteConfig } from '@/data/portfolioData';

const navItems = [
  { label: 'About', href: '#about', index: '02' },
  { label: 'Skills', href: '#skills', index: '03' },
  { label: 'Work', href: '#projects', index: '04' },
  { label: 'Record', href: '#experience', index: '05' },
  { label: 'Contact', href: '#contact', index: '06' },
];

const initials = siteConfig.name
  .split(/\s+/)
  .map((part) => part[0])
  .join('')
  .slice(0, 2)
  .toUpperCase();

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.slice(1));

    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const marker = window.scrollY + window.innerHeight * 0.35;

      for (const section of sectionIds) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (marker >= top && marker < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Desktop rail */}
      <header className="fixed inset-y-0 left-0 z-50 hidden w-20 flex-col items-center justify-between border-r border-zinc-200/80 bg-[#fbfbfa]/85 py-8 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-[#09090b]/85 lg:flex">
        <a
          href="#hero"
          aria-label={`${siteConfig.name} — back to top`}
          className="font-display text-xl tracking-tight text-zinc-900 transition-colors hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-zinc-50 dark:hover:text-emerald-400"
        >
          {initials}
        </a>

        <nav aria-label="Primary Navigation" className="flex flex-col items-center gap-7">
          {navItems.map((item) => {
            const sectionId = item.href.slice(1);
            const isActive = activeSection === sectionId;

            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className="group flex flex-col items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4 focus-visible:ring-offset-[#fbfbfa] dark:focus-visible:ring-offset-[#09090b]"
              >
                <span
                  aria-hidden="true"
                  className={`h-4 w-px transition-colors ${
                    isActive
                      ? 'bg-emerald-500'
                      : 'bg-transparent group-hover:bg-zinc-400 dark:group-hover:bg-zinc-600'
                  }`}
                />
                <span className="font-mono text-[8px] tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
                  {item.index}
                </span>
                <span
                  className={`text-[9px] uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-zinc-500 group-hover:text-zinc-900 dark:text-zinc-400 dark:group-hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>

        <div className="flex flex-col items-center gap-4">
          <ThemeToggle />
          <a
            href={siteConfig.calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Schedule a call"
            className="rounded-md border border-emerald-500/30 bg-emerald-500/10 p-2 text-emerald-600 transition-colors hover:bg-emerald-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-emerald-400"
          >
            <CalendarDays className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* Mobile bar */}
      <header className="fixed inset-x-0 top-0 z-50 lg:hidden">
        <div
          className={`flex h-14 items-center justify-between border-b border-zinc-200/80 bg-[#fbfbfa]/90 px-4 backdrop-blur-xl transition-shadow dark:border-zinc-800/80 dark:bg-[#09090b]/90 ${
            scrolled ? 'shadow-sm shadow-black/5 dark:shadow-black/20' : ''
          }`}
        >
          <a
            href="#hero"
            aria-label={`${siteConfig.name} — back to top`}
            className="font-display text-lg tracking-tight text-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-zinc-50"
          >
            {initials}
          </a>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-md border border-zinc-200/80 bg-zinc-100 p-2 text-zinc-700 transition-colors hover:bg-zinc-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-zinc-700/60 dark:bg-zinc-800/70 dark:text-zinc-300 dark:hover:bg-zinc-800"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-navigation-menu"
              aria-label="Mobile Navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="fixed inset-0 top-14 z-40 flex flex-col bg-[#fbfbfa] px-6 pb-10 pt-8 dark:bg-[#09090b]"
            >
              <div className="flex flex-col divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="group flex items-baseline justify-between py-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[9px] tracking-[0.2em] text-zinc-400">
                        {item.index}
                      </span>
                      <span className="font-display text-3xl tracking-tight text-zinc-900 transition-colors group-hover:text-emerald-600 dark:text-zinc-50 dark:group-hover:text-emerald-400">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                  </a>
                ))}
              </div>

              <a
                href={siteConfig.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-md bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              >
                <CalendarDays className="h-4 w-4" />
                Schedule a call
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
