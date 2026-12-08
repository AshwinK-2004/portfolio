'use client';

import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  Suspense,
} from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '@/data/portfolioData';
import { Project, ProjectCategory } from '@/types/portfolio';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { Badge } from '@/components/ui/Badge';
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Github,
  TrendingUp,
  X,
  Layers,
  CheckCircle2,
  BookOpen,
  Link2,
  Check,
} from 'lucide-react';

type FilterOption = 'All' | ProjectCategory;

const filterOptions: FilterOption[] = ['All', 'Full-Stack', 'AI / ML', 'Hardware'];

/**
 * Isolated query-param reader wrapped in <Suspense fallback={null}>
 * so Next.js static prerendering succeeds cleanly with zero bailouts.
 */
function ProjectQueryReader({
  onSlugChange,
}: {
  onSlugChange: (slug: string | null) => void;
}) {
  const searchParams = useSearchParams();
  const slug = searchParams.get('project');

  useEffect(() => {
    onSlugChange(slug);
  }, [slug, onSlugChange]);

  return null;
}

export function Projects() {
  const router = useRouter();
  const pathname = usePathname();
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);

  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const activeIndex = activeSlug
    ? projects.findIndex((p) => p.slug === activeSlug)
    : -1;
  const activeProject: Project | null =
    activeIndex >= 0 ? projects[activeIndex] : null;

  const syncSlugFromUrl = useCallback((slug: string | null) => {
    if (slug && projects.some((p) => p.slug === slug)) {
      setActiveSlug(slug);
    } else {
      setActiveSlug(null);
    }
  }, []);

  const openCaseStudy = useCallback(
    (slug: string, triggerEl?: HTMLElement | null) => {
      if (triggerEl) {
        lastTriggerRef.current = triggerEl;
      }
      setActiveSlug(slug);
      setLinkCopied(false);
      router.replace(`${pathname}?project=${encodeURIComponent(slug)}`, {
        scroll: false,
      });
    },
    [pathname, router]
  );

  const closeCaseStudy = useCallback(() => {
    setActiveSlug(null);
    setLinkCopied(false);
    router.replace(pathname, { scroll: false });
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, [pathname, router]);

  const navigateCaseStudy = useCallback(
    (direction: -1 | 1) => {
      if (activeIndex < 0) return;
      const nextIndex = (activeIndex + direction + projects.length) % projects.length;
      const nextProject = projects[nextIndex];
      if (nextProject) {
        setActiveSlug(nextProject.slug);
        setLinkCopied(false);
        router.replace(
          `${pathname}?project=${encodeURIComponent(nextProject.slug)}`,
          { scroll: false }
        );
      }
    },
    [activeIndex, pathname, router]
  );

  // Focus management, body scroll lock, and keyboard navigation when drawer is open
  useEffect(() => {
    if (!activeProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCaseStudy();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateCaseStudy(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        navigateCaseStudy(1);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject, closeCaseStudy, navigateCaseStudy]);

  const handleCopyShareLink = async () => {
    if (!activeProject || typeof window === 'undefined') return;
    try {
      const shareUrl = `${window.location.origin}${pathname}?project=${activeProject.slug}#projects`;
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2400);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <Suspense fallback={null}>
        <ProjectQueryReader onSlugChange={syncSlugFromUrl} />
      </Suspense>

      {/* Editorial Section Header + Filter Pills */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-handwriting text-3xl font-bold text-[#059669] dark:text-emerald-400 sm:text-4xl">
            Selected engineering &amp; AI builds
          </p>
          <h2
            id="projects-heading"
            className="mt-1 text-3xl font-extrabold tracking-[-0.03em] text-zinc-950 dark:text-zinc-50 sm:text-5xl"
          >
            Projects
          </h2>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2"
        >
          {filterOptions.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 sm:text-sm ${
                  isSelected
                    ? 'text-white dark:text-zinc-950'
                    : 'border border-zinc-200/90 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeProjectFilterPill"
                    className="absolute inset-0 -z-10 rounded-full bg-zinc-950 shadow-sm dark:bg-white"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-Column SpotlightCard Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => {
            const previewGradient =
              project.previewAccent === 'emerald'
                ? 'from-emerald-50 via-[#fafafa] to-emerald-100/60 dark:from-emerald-950/40 dark:via-zinc-900 dark:to-emerald-900/20'
                : project.previewAccent === 'amber'
                ? 'from-amber-50 via-[#fafafa] to-amber-100/60 dark:from-amber-950/35 dark:via-zinc-900 dark:to-amber-900/20'
                : 'from-zinc-100 via-[#fafafa] to-zinc-200/50 dark:from-zinc-900 dark:via-[#141418] dark:to-zinc-800/40';

            const dotAccent =
              project.previewAccent === 'amber' ? 'bg-[#d97706]' : 'bg-[#059669]';

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.24 }}
                className="h-full"
              >
                <SpotlightCard
                  onClick={(e) => {
                    const target = e.target as HTMLElement;
                    if (target.closest('a, button')) return;
                    openCaseStudy(project.slug, e.currentTarget);
                  }}
                  className="h-full cursor-pointer"
                  contentClassName="p-5 sm:p-6 justify-between"
                >
                  <div>
                    {/* Crisp Visual Preview Frame */}
                    <div
                      className={`relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-zinc-200/80 bg-gradient-to-br p-4 dark:border-zinc-800/90 ${previewGradient}`}
                    >
                      {/* Architectural dot grid inside preview frame */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(9,9,11,0.08)_1px,transparent_1px)] [background-size:18px_18px] dark:bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)]"
                      />

                      <div className="relative z-10 flex h-full flex-col justify-between">
                        {/* Top preview chrome */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/90 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:text-zinc-300">
                            <span className={`h-1.5 w-1.5 rounded-full ${dotAccent}`} />
                            {project.category}
                          </span>
                          <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                            {project.year}
                          </span>
                        </div>

                        {/* Stylized interactive wireframe/mockup centerpiece */}
                        <div className="mx-auto my-2 w-full max-w-[85%] rounded-xl border border-zinc-200/90 bg-white/90 p-3 shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 dark:border-zinc-700/70 dark:bg-zinc-900/90">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] font-semibold tracking-wider text-zinc-500 dark:text-zinc-400">
                              {project.previewLabel}
                            </span>
                            <div className="flex gap-1" aria-hidden="true">
                              <span className="h-1.5 w-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                              <span className={`h-1.5 w-1.5 rounded-full ${dotAccent}`} />
                            </div>
                          </div>
                          <div className="mt-2.5 space-y-1.5" aria-hidden="true">
                            <div className="h-2 w-3/4 rounded-full bg-zinc-200/90 dark:bg-zinc-800" />
                            <div className="grid grid-cols-3 gap-1.5">
                              <div className="h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800/80" />
                              <div className="h-7 rounded-lg bg-[#059669]/15 dark:bg-emerald-500/15" />
                              <div className="h-7 rounded-lg bg-[#d97706]/15 dark:bg-amber-500/15" />
                            </div>
                          </div>
                        </div>

                        {/* Bottom preview metric */}
                        {project.metrics ? (
                          <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-zinc-950/90 px-3 py-1 text-[11px] font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">
                            <TrendingUp
                              className="h-3 w-3 text-[#34d399] dark:text-[#059669]"
                              aria-hidden="true"
                            />
                            <span>{project.metrics}</span>
                          </div>
                        ) : (
                          <span />
                        )}
                      </div>
                    </div>

                    {/* Role + Title + Description */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {project.role}
                      </span>
                      {project.featured && (
                        <Badge variant="amber" size="sm">
                          Featured
                        </Badge>
                      )}
                    </div>

                    <h3 className="mt-2 text-lg font-bold tracking-tight text-zinc-950 transition-colors group-hover:text-[#059669] dark:text-zinc-50 dark:group-hover:text-emerald-400 sm:text-xl">
                      <button
                        type="button"
                        onClick={(e) => openCaseStudy(project.slug, e.currentTarget)}
                        className="text-left focus:outline-none focus-visible:underline"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.description}
                    </p>

                    {/* Tech Stack Chips */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="default" size="sm">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer: Case Study Trigger + Optional Live Demo + GitHub Link */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
                    <button
                      type="button"
                      onClick={(e) => openCaseStudy(project.slug, e.currentTarget)}
                      aria-label={`Open architecture case study for ${project.title}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#059669] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-emerald-400"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Case Study</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open live demo for ${project.title}`}
                          className="inline-flex items-center gap-1 rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-[#059669]/40 hover:text-[#059669] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] dark:border-zinc-800 dark:text-zinc-300 dark:hover:text-emerald-400"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View GitHub repository for ${project.title}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-3.5 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-[#059669]/40 hover:bg-[#059669]/10 hover:text-[#047857] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] dark:border-zinc-800 dark:text-zinc-200 dark:hover:border-emerald-500/40 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-300"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Accessible URL-Synced Project Case-Study Drawer / Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeCaseStudy}
            className="fixed inset-0 z-[75] flex items-end justify-center bg-zinc-950/65 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 28, scale: 0.98 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-[#121215] sm:max-h-[86vh] sm:rounded-3xl"
            >
              {/* Modal Sticky Header */}
              <div className="flex items-start justify-between gap-4 border-b border-zinc-200/90 px-5 py-4 dark:border-zinc-800 sm:px-7 sm:py-5">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant={
                        activeProject.previewAccent === 'amber'
                          ? 'amber'
                          : 'emerald'
                      }
                      size="sm"
                    >
                      {activeProject.category}
                    </Badge>
                    <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {activeProject.year} • {activeProject.role}
                    </span>
                  </div>
                  <h3
                    id="case-study-modal-title"
                    className="mt-2 text-xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-2xl"
                  >
                    {activeProject.title}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    aria-label="Copy direct link to this case study"
                    title="Copy shareable case-study link"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-zinc-200 px-3 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                  >
                    {linkCopied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-[#059669] dark:text-emerald-400"
                          aria-hidden="true"
                        />
                        <span className="hidden sm:inline">Copied</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="hidden sm:inline">Share</span>
                      </>
                    )}
                  </button>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeCaseStudy}
                    aria-label="Close project case study"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Modal Scrollable Body */}
              <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
                {/* Key Highlight Pill */}
                {activeProject.metrics && (
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/25 bg-[#059669]/[0.07] px-3.5 py-1.5 text-xs font-semibold text-[#047857] dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{activeProject.metrics}</span>
                  </div>
                )}

                {/* Problem Context */}
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Problem &amp; Context
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {activeProject.problem}
                  </p>
                </div>

                {/* Architecture Highlights */}
                <div className="rounded-2xl border border-zinc-200/90 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-5">
                  <div className="flex items-center gap-2">
                    <Layers
                      className="h-4 w-4 text-[#059669] dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                      Architecture &amp; Engineering Highlights
                    </h4>
                  </div>

                  <ul className="mt-3.5 space-y-2.5">
                    {activeProject.architectureHighlights.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Outcome */}
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Outcome
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {activeProject.outcome}
                  </p>
                </div>

                {/* Stack Chips */}
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Technologies Used
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {activeProject.tags.map((tag) => (
                      <Badge key={tag} variant="default" size="sm">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Sticky Footer: Prev / Next Navigation + Repository CTA */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/90 bg-zinc-50/70 px-5 py-3.5 dark:border-zinc-800 dark:bg-zinc-900/40 sm:px-7">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigateCaseStudy(-1)}
                    aria-label="Previous project case study"
                    className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300 dark:hover:text-white"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prev</span>
                  </button>

                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {activeIndex + 1} / {projects.length}
                  </span>

                  <button
                    type="button"
                    onClick={() => navigateCaseStudy(1)}
                    aria-label="Next project case study"
                    className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300 dark:hover:text-white"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {activeProject.demoUrl && (
                    <a
                      href={activeProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-[#059669]/40 hover:text-[#059669] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#059669] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#047857] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {activeProject.githubUrl.endsWith('/AutoSparePro')
                          ? 'View Repository'
                          : 'GitHub Profile'}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
