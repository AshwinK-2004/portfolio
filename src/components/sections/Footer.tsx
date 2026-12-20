'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUp, Clock, ShieldCheck } from 'lucide-react';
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
          <span className="font-handwriting text-lg text-[#047857] dark:text-emerald-400">
            Designed &amp; built with care
          </span>
        </div>

        {/* Local Time Pill */}
        {timeString && (
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <Clock className="h-3.5 w-3.5 text-[#047857] dark:text-emerald-400" aria-hidden="true" />
            <span>LOCAL TIME {timeString}</span>
          </div>
        )}

        {/* Back to Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          className="btn-secondary px-3.5 py-1.5 text-xs"
          aria-label="Back to top"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Privacy & Contact Form Notice */}
      <div className="mx-auto mt-8 max-w-6xl border-t border-zinc-200/80 px-4 pt-6 dark:border-zinc-800/80 sm:px-6 lg:px-8">
        <p className="flex items-start justify-center gap-2 text-center text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:justify-start sm:text-left">
          <ShieldCheck
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#047857] dark:text-emerald-400"
            aria-hidden="true"
          />
          <span>
            <strong className="font-semibold text-zinc-700 dark:text-zinc-300">
              Privacy:
            </strong>{' '}
            Contact form messages are processed via Web3Forms solely to deliver
            your inquiry by email and are never sold or used for tracking. This
            site uses no advertising or analytics cookies.
          </span>
        </p>
      </div>
    </footer>
  );
}
