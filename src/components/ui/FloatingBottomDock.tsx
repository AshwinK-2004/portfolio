'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '@/data/portfolioData';
import { X, Copy, Check, ArrowUpRight } from 'lucide-react';

export function FloatingBottomDock() {
  const [dismissed, setDismissed] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const footerEl = document.getElementById('site-footer');
    if (!footerEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setFooterVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      const contactEl = document.getElementById('contact');
      contactEl?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isVisible = !dismissed && !footerVisible;

  return (
    <>
      {/* Accessible Toast Notification */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white shadow-xl dark:bg-white dark:text-zinc-950"
          >
            <span className="inline-flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-[#34d399] dark:text-[#059669]" aria-hidden="true" />
              Copied {siteConfig.email}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bottom Glass Pill Dock */}
      <AnimatePresence>
        {isVisible && (
          <motion.aside
            aria-label="Quick connect dock"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4"
          >
            <div className="glass-pill pointer-events-auto flex max-w-full items-center gap-2.5 rounded-full py-2 pl-3 pr-2 sm:gap-3.5 sm:pl-4">
              {/* Handwritten "New" accent badge */}
              <span className="inline-flex shrink-0 items-center rounded-full bg-[#d97706]/15 px-2.5 py-0.5 font-handwriting text-base font-bold leading-none text-[#b45309] dark:bg-amber-500/20 dark:text-amber-300">
                {siteConfig.dockBadge}
              </span>

              {/* Dock Message */}
              <p className="truncate text-xs font-medium text-zinc-800 dark:text-zinc-200 sm:text-sm">
                {siteConfig.dockMessage}
              </p>

              {/* Actions: Copy Email + Connect */}
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#059669] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 dark:bg-white dark:text-zinc-950 dark:hover:bg-emerald-400"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Copy Email</span>
                      <span className="sm:hidden">Email</span>
                    </>
                  )}
                </button>

                <a
                  href="#contact"
                  aria-label="Scroll to connect section"
                  className="hidden items-center gap-1 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-[#059669]/40 hover:text-[#059669] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:text-emerald-400 sm:inline-flex"
                >
                  <span>Connect</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setDismissed(true)}
                  aria-label="Dismiss quick connect dock"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-200/70 hover:text-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

