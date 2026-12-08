'use client';

import React, { useState, useEffect } from 'react';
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
    <footer
      id="site-footer"
      className="mt-16 w-full border-t border-zinc-200/90 bg-white py-12 dark:border-zinc-800/90 dark:bg-[#0c0c0f]"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <div className="flex items-center gap-2">
            <span className="font-bold text-zinc-950 dark:text-zinc-100">
              {siteConfig.name}
            </span>
            <span aria-hidden="true">•</span>
            <span>© {new Date().getFullYear()} All rights reserved</span>
          </div>
          <span className="font-handwriting text-lg text-[#059669] dark:text-emerald-400">
            Designed &amp; built with care
          </span>
        </div>

        {/* Local Time Pill */}
        {timeString && (
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <Clock className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
            <span>LOCAL TIME {timeString}</span>
          </div>
        )}

        {/* Back to Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 font-semibold text-zinc-700 transition-colors hover:border-[#059669]/40 hover:text-[#059669] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-emerald-400"
          aria-label="Back to top"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
