'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { technicalNotes } from '@/data/portfolioData';
import { TechnicalNote } from '@/types/portfolio';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { Badge } from '@/components/ui/Badge';
import { TextReveal } from '@/components/ui/TextReveal';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  X,
} from 'lucide-react';

export function Writing() {
  const router = useRouter();
  const pathname = usePathname();
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const activeIndex = activeSlug
    ? technicalNotes.findIndex((n) => n.slug === activeSlug)
    : -1;
  const activeNote: TechnicalNote | null =
    activeIndex >= 0 ? technicalNotes[activeIndex] : null;

  const openNote = useCallback(
    (slug: string, triggerEl?: HTMLElement | null) => {
      if (triggerEl) {
        lastTriggerRef.current = triggerEl;
      }
      setActiveSlug(slug);
    },
    []
  );

  const closeNote = useCallback((restoreFocus = true) => {
    setActiveSlug(null);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        lastTriggerRef.current?.focus();
      });
    }
  }, []);

  const navigateNote = useCallback(
    (direction: -1 | 1) => {
      if (activeIndex < 0) return;
      const nextIndex =
        (activeIndex + direction + technicalNotes.length) %
        technicalNotes.length;
      const nextNote = technicalNotes[nextIndex];
      if (nextNote) {
        setActiveSlug(nextNote.slug);
      }
    },
    [activeIndex]
  );

  const handleOpenProjectCaseStudy = useCallback(
    (projectSlug: string) => {
      closeNote(false);
      router.replace(`${pathname}?project=${encodeURIComponent(projectSlug)}`, {
        scroll: false,
      });
      requestAnimationFrame(() => {
        const projectsEl = document.getElementById('projects');
        projectsEl?.scrollIntoView({ behavior: 'smooth' });
      });
    },
    [closeNote, pathname, router]
  );

  useEffect(() => {
    if (!activeNote) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeNote();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateNote(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        navigateNote(1);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeNote, closeNote, navigateNote]);

  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="mx-auto max-w-6xl scroll-mt-28 px-4 py-20 sm:px-6 md:py-28 lg:px-8 lg:py-32"
    >
      <div className="max-w-2xl">
        <div className="group/heading pointer-events-none w-fit">
          <p className="pointer-events-auto w-fit font-handwriting text-3xl font-bold text-[#047857] transition-[letter-spacing,transform] duration-300 ease-out group-hover/heading:-translate-y-0.5 group-hover/heading:tracking-[0.02em] dark:text-emerald-400 sm:text-4xl">
            Notes from building
          </p>
          <TextReveal className="mt-1">
            <h2
              id="writing-heading"
              className="text-section-heading pointer-events-auto inline-block font-extrabold text-zinc-950 transition-[letter-spacing,transform] duration-300 ease-out group-hover/heading:translate-x-0.5 group-hover/heading:tracking-[-0.015em] dark:text-zinc-50"
            >
              Technical Notes
            </h2>
          </TextReveal>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
          Short notes on backend locking, ESP32 serial firmware, and ML data prep.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {technicalNotes.map((note) => {
          const badgeVariant =
            note.accent === 'amber'
              ? 'amber'
              : note.accent === 'emerald'
              ? 'emerald'
              : 'outline';

          return (
            <article key={note.id} className="h-full">
              <SpotlightCard
                onClick={(e) => {
                  const target = e.target as HTMLElement;
                  if (target.closest('a, button')) return;
                  openNote(note.slug, e.currentTarget);
                }}
                className="h-full cursor-pointer"
                contentClassName="p-6 justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant={badgeVariant} size="sm">
                      {note.category}
                    </Badge>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {note.readTime}
                    </span>
                  </div>

                  <p className="mt-3 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    {note.date}
                  </p>

                  <h3 className="mt-1.5 text-lg font-bold leading-snug tracking-tight text-zinc-950 transition-colors group-hover:text-[#047857] dark:text-zinc-50 dark:group-hover:text-emerald-400">
                    <button
                      type="button"
                      onClick={(e) => openNote(note.slug, e.currentTarget)}
                      className="text-left focus:outline-none focus-visible:underline"
                    >
                      {note.title}
                    </button>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {note.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {note.tags.map((tag) => (
                      <Badge key={tag} variant="default" size="sm">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
                  <button
                    type="button"
                    onClick={(e) => openNote(note.slug, e.currentTarget)}
                    aria-label={`Read technical note: ${note.title}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#047857] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-emerald-400"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Read note</span>
                  </button>

                  {note.relatedProjectSlug && (
                    <button
                      type="button"
                      onClick={() =>
                        handleOpenProjectCaseStudy(note.relatedProjectSlug!)
                      }
                      className="btn-link font-mono text-xs"
                    >
                      <span>Case study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </SpotlightCard>
            </article>
          );
        })}
      </div>

      {/* Accessible Technical Note Modal / Drawer */}
      <AnimatePresence>
        {activeNote && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="note-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => closeNote()}
            className="fixed inset-0 z-[75] flex items-end justify-center bg-zinc-950/65 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 28, scale: 0.98 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-[#121215] sm:max-h-[86vh] sm:rounded-2xl"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-zinc-200/90 px-5 py-4 dark:border-zinc-800 sm:px-7 sm:py-5">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant={
                        activeNote.accent === 'amber'
                          ? 'amber'
                          : activeNote.accent === 'emerald'
                          ? 'emerald'
                          : 'outline'
                      }
                      size="sm"
                    >
                      {activeNote.category}
                    </Badge>
                    <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {activeNote.date} • {activeNote.readTime}
                    </span>
                  </div>
                  <h3
                    id="note-modal-title"
                    className="mt-2 text-xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-2xl"
                  >
                    {activeNote.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => closeNote()}
                  aria-label="Close technical note"
                  className="btn-icon h-9 w-9 shrink-0"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
                {/* Key Takeaways Box */}
                <div className="rounded-2xl border border-zinc-200/90 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-5">
                  <div className="flex items-center gap-2">
                    <FileText
                      className="h-4 w-4 text-[#047857] dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                      Key Takeaways
                    </h4>
                  </div>

                  <ul className="mt-3 space-y-2">
                    {activeNote.takeaways.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#047857] dark:text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Write-up Paragraphs */}
                <div className="space-y-4">
                  {activeNote.body.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Tags */}
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                    Topics
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {activeNote.tags.map((tag) => (
                      <Badge key={tag} variant="default" size="sm">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sticky Footer: Prev / Next + Related Case Study CTA */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/90 bg-zinc-50/70 px-5 py-3.5 dark:border-zinc-800 dark:bg-zinc-900/40 sm:px-7">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigateNote(-1)}
                    aria-label="Previous technical note"
                    className="btn-secondary px-3.5 py-1.5 text-xs"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prev</span>
                  </button>

                  <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
                    {activeIndex + 1} / {technicalNotes.length}
                  </span>

                  <button
                    type="button"
                    onClick={() => navigateNote(1)}
                    aria-label="Next technical note"
                    className="btn-secondary px-3.5 py-1.5 text-xs"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                {activeNote.relatedProjectSlug && (
                  <button
                    type="button"
                    onClick={() =>
                      handleOpenProjectCaseStudy(activeNote.relatedProjectSlug!)
                    }
                    className="btn-primary px-4 py-2 text-xs"
                  >
                    <span>Open Project Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
