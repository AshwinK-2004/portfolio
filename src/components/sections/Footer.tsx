'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp, Clock } from 'lucide-react';
import { siteConfig } from '@/data/portfolioData';

export function Footer() {
  const [timeString, setTimeString] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-200/80 bg-zinc-50/50 px-6 py-10 dark:border-zinc-800/80 dark:bg-[#0c0c0e] sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500">
            Colophon
          </p>
          <p className="mt-2 font-display text-3xl tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            {siteConfig.name}
            <span className="text-emerald-500">.</span>
          </p>
        </div>

        <div className="text-xs text-zinc-500 dark:text-zinc-400 lg:col-span-3">
          <p>© {new Date().getFullYear()} — All rights reserved</p>
          <p className="mt-1">{siteConfig.location}</p>
        </div>

        <div className="flex items-center gap-3 lg:col-span-3 lg:justify-end">
          {timeString ? (
            <span className="inline-flex items-center gap-1.5 border border-zinc-200 px-2.5 py-1 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              <Clock className="h-3 w-3 text-emerald-500" />
              {timeString}
            </span>
          ) : null}

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-600 transition-colors hover:border-emerald-500/50 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-emerald-400"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
