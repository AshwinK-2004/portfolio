'use client';

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { siteConfig, socialLinks, keyMetrics } from '@/data/portfolioData';
import { useHeroIntro } from '@/components/ui/HeroIntroContext';
import {
  Github,
  Linkedin,
  Mail,
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  Terminal,
} from 'lucide-react';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

let hasHandledInitialScroll = false;

const iconMap: Record<string, React.ReactNode> = {
  github: <Github className="h-4 w-4" aria-hidden="true" />,
  linkedin: <Linkedin className="h-4 w-4" aria-hidden="true" />,
  mail: <Mail className="h-4 w-4" aria-hidden="true" />,
};

interface SharedHeroProps {
  portraitError: boolean;
  onPortraitError: () => void;
  onVideoError: () => void;
}

function HeroLeftColumn({ compact = false }: { compact?: boolean }) {
  return (
    <>
      <p
        className={`font-handwriting font-bold text-[#047857] dark:text-emerald-400 ${
          compact ? 'text-2xl lg:text-4xl' : 'text-3xl sm:text-4xl'
        }`}
      >
        {siteConfig.greeting}
      </p>

      <h1
        className={`mt-2 font-extrabold tracking-[-0.04em] text-zinc-950 dark:text-zinc-50 ${
          compact
            ? 'text-3xl leading-[1.08] md:text-5xl md:leading-[1.08] lg:text-[4rem] lg:leading-[1.06] xl:text-[4.25rem] xl:leading-[1.06]'
            : 'text-4xl leading-[1.08] sm:text-6xl sm:leading-[1.06] lg:text-[4.25rem] lg:leading-[1.06]'
        }`}
      >
        {siteConfig.name}
      </h1>

      <p
        className={`mt-4 font-semibold tracking-tight text-zinc-800 dark:text-zinc-200 ${
          compact ? 'text-sm lg:text-base' : 'text-sm sm:text-base'
        }`}
      >
        {siteConfig.title}
      </p>

      <p
        className={`mt-3 max-w-xl leading-relaxed text-zinc-600 dark:text-zinc-400 ${
          compact ? 'text-sm lg:text-base' : 'text-sm sm:text-base'
        }`}
      >
        {siteConfig.tagline}
      </p>

      {/* Row of circular glass social icon buttons (GitHub, LinkedIn, Email) */}
      <div
        role="group"
        aria-label="Social links"
        className={`${
          compact ? 'mt-5 lg:mt-6' : 'mt-7'
        } flex flex-wrap items-center gap-3`}
      >
        {socialLinks.map((social) => {
          const isMail = social.url.startsWith('mailto:');
          return (
            <a
              key={social.platform}
              href={social.url}
              target={isMail ? undefined : '_blank'}
              rel={isMail ? undefined : 'noopener noreferrer'}
              aria-label={social.label}
              title={social.platform}
              className="glass-pill inline-flex h-11 w-11 items-center justify-center rounded-full text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#047857]/40 hover:text-[#047857] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 dark:text-zinc-300 dark:hover:text-emerald-400 dark:focus-visible:ring-offset-zinc-950"
            >
              {iconMap[social.icon] || (
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              )}
            </a>
          );
        })}

        <a href="#projects" className="btn-primary ml-1 px-5 py-2.5 text-sm">
          <span>Explore projects</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* 2-Column Editorial Metric Strip */}
      <div
        className={`${
          compact ? 'mt-6 pt-5 lg:mt-8 lg:pt-6' : 'mt-10 pt-7'
        } grid max-w-xl grid-cols-1 gap-4 border-t border-zinc-200/90 dark:border-zinc-800 sm:grid-cols-2 sm:gap-8`}
      >
        {keyMetrics.map((metric) => (
          <div key={metric.label} className="flex flex-col">
            <div className="flex items-baseline gap-2">
              <span
                className={`font-mono font-bold tracking-tight text-zinc-950 dark:text-white ${
                  compact ? 'text-2xl lg:text-4xl' : 'text-3xl sm:text-4xl'
                }`}
              >
                {metric.value}
              </span>
              <span
                className="h-2 w-2 rounded-full bg-[#d97706]"
                aria-hidden="true"
              />
            </div>
            <span className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {metric.label}
            </span>
            {metric.description && (
              <span className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                {metric.description}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Specific Internship Availability Panel */}
      <div
        className={`${
          compact ? 'mt-5 p-3.5 lg:mt-6 lg:p-4' : 'mt-7 p-4'
        } max-w-xl rounded-2xl border border-[#047857]/25 bg-[#047857]/[0.05] dark:border-emerald-500/30 dark:bg-emerald-950/25`}
      >
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#047857] opacity-60 dark:bg-emerald-400" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#047857] dark:bg-emerald-400" />
          </span>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#047857] dark:text-emerald-300">
            {siteConfig.availabilityDetails.badge}
          </span>
        </div>

        <dl className="mt-3 grid grid-cols-1 gap-2.5 border-t border-[#047857]/15 pt-3 text-xs dark:border-emerald-500/20 sm:grid-cols-2 sm:gap-3">
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              Role Type
            </dt>
            <dd className="mt-0.5 font-semibold text-zinc-900 dark:text-zinc-100">
              {siteConfig.availabilityDetails.roleType}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              Duration
            </dt>
            <dd className="mt-0.5 font-semibold text-zinc-900 dark:text-zinc-100">
              {siteConfig.availabilityDetails.duration}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              Availability
            </dt>
            <dd className="mt-0.5 font-semibold text-zinc-900 dark:text-zinc-100">
              {siteConfig.availabilityDetails.startDate}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              Work Mode
            </dt>
            <dd className="mt-0.5 font-semibold text-zinc-900 dark:text-zinc-100">
              {siteConfig.availabilityDetails.workMode}
            </dd>
          </div>
        </dl>
      </div>
    </>
  );
}

function HeroPortraitFallback() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(9,9,11,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(9,9,11,0.04)_1px,transparent_1px)] bg-[size:28px_28px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#059669]/15 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#d97706]/15 blur-2xl"
      />

      <div className="absolute inset-x-5 top-5 z-10 flex items-center justify-between font-mono text-xs font-medium tracking-wider text-zinc-600 dark:text-zinc-400">
        <span className="inline-flex items-center gap-1.5">
          <Terminal
            className="h-3.5 w-3.5 text-[#047857] dark:text-emerald-400"
            aria-hidden="true"
          />
          {siteConfig.handle}
        </span>
        <span>06.9271° N, 79.8612° E</span>
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="relative flex h-36 w-36 items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 rotate-6 rounded-2xl border border-[#047857]/25 bg-[#047857]/[0.04] dark:border-emerald-500/25 dark:bg-emerald-500/[0.06]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-2 -rotate-6 rounded-2xl border border-[#d97706]/25 bg-[#d97706]/[0.04] dark:border-amber-500/25 dark:bg-amber-500/[0.05]"
          />
          <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-zinc-200/90 bg-white/95 shadow-md dark:border-zinc-700/80 dark:bg-zinc-900/95">
            <span className="text-4xl font-extrabold tracking-[-0.05em] text-zinc-950 dark:text-white">
              {siteConfig.initials}
            </span>
            <span className="mt-1 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#047857]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#b45309]" />
            </span>
          </div>
        </div>

        <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-zinc-700 dark:text-zinc-300">
          AI • Full-Stack • Embedded
        </p>
        <p className="mt-1 font-handwriting text-2xl font-bold text-[#047857] dark:text-emerald-400">
          SLIIT • Artificial Intelligence
        </p>
      </div>
    </>
  );
}

function useVideoScrubController(
  videoRef: React.RefObject<HTMLVideoElement | null>,
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'],
  scrubEndProgress: number
) {
  const durationRef = useRef<number>(7);
  const targetTimeRef = useRef<number>(0.001);
  const currentTimeRef = useRef<number>(0.001);
  const rafIdRef = useRef<number | null>(null);

  const seekToProgress = useCallback(
    (progress: number) => {
      const maxTime = Math.max(0.001, durationRef.current - 0.04);
      const normalized = Math.min(1, Math.max(0, progress / scrubEndProgress));
      return normalized === 0 ? 0.001 : Math.min(maxTime, normalized * maxTime);
    },
    [scrubEndProgress]
  );

  const startScrubLoop = useCallback(() => {
    if (rafIdRef.current !== null) return;

    const tick = () => {
      const video = videoRef.current;
      const target = targetTimeRef.current;
      const diff = target - currentTimeRef.current;

      if (Math.abs(diff) < 0.015) {
        currentTimeRef.current = target;
        if (video && video.readyState >= 2) {
          if (video.seeking) {
            rafIdRef.current = requestAnimationFrame(tick);
            return;
          }
          if (Math.abs(video.currentTime - target) > 0.03) {
            video.currentTime = target;
          }
        }
        rafIdRef.current = null;
        return;
      }

      currentTimeRef.current += diff * 0.18;

      if (
        video &&
        video.readyState >= 2 &&
        !video.seeking &&
        Math.abs(video.currentTime - currentTimeRef.current) > 0.03
      ) {
        video.currentTime = currentTimeRef.current;
      }

      rafIdRef.current = requestAnimationFrame(tick);
    };

    rafIdRef.current = requestAnimationFrame(tick);
  }, [videoRef]);

  const handleVideoLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (Number.isFinite(video.duration) && video.duration > 0) {
      durationRef.current = video.duration;
    }

    video.muted = true;
    video.pause();

    const initialTime = seekToProgress(scrollYProgress.get());
    currentTimeRef.current = initialTime;
    targetTimeRef.current = initialTime;

    if (Math.abs(video.currentTime - initialTime) > 0.005) {
      video.currentTime = initialTime;
    }
  }, [scrollYProgress, seekToProgress, videoRef]);

  useEffect(() => {
    const video = videoRef.current;
    if (video && video.readyState >= 1) {
      handleVideoLoadedMetadata();
    }

    const unsubscribe = scrollYProgress.on('change', (latest) => {
      targetTimeRef.current = seekToProgress(latest);
      startScrubLoop();
    });

    return () => {
      unsubscribe();
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [
    handleVideoLoadedMetadata,
    scrollYProgress,
    seekToProgress,
    startScrubLoop,
    videoRef,
  ]);

  return { handleVideoLoadedMetadata };
}

/**
 * Standard static hero (used for SSR HTML, prefers-reduced-motion, or video error fallback)
 */
function StaticHero({
  portraitError,
  onPortraitError,
}: Omit<SharedHeroProps, 'onVideoError'>) {
  return (
    <section
      id="hero"
      aria-label="Introduction and overview"
      className="relative mx-auto max-w-6xl scroll-mt-28 px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36 lg:px-8"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <HeroLeftColumn />
        </div>

        <div className="mx-auto w-full max-w-[410px] lg:col-span-5 lg:ml-auto lg:mr-0">
          <div className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-zinc-200 bg-white p-3 shadow-tactile-card dark:border-zinc-800 dark:bg-[#121215]">
              <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-100 via-[#fafafa] to-emerald-50/70 dark:from-zinc-900 dark:via-[#141418] dark:to-emerald-950/30">
                {!portraitError ? (
                  <>
                    <Image
                      src={siteConfig.portraitUrl}
                      alt={`${siteConfig.name} portrait`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 410px, 390px"
                      className="object-cover object-[center_18%]"
                      onError={onPortraitError}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-zinc-950/30 via-transparent to-transparent"
                    />
                  </>
                ) : (
                  <HeroPortraitFallback />
                )}
              </div>
            </div>

            <a
              href="#contact"
              aria-label="Open contact section to connect"
              className="glass-pill absolute bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-zinc-900 transition-transform hover:-translate-y-0.5 hover:text-[#047857] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] dark:text-zinc-100 dark:hover:text-emerald-400"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#047857] opacity-60 dark:bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#047857] dark:bg-emerald-400" />
              </span>
              <span>{siteConfig.statusBadge}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div
            role="group"
            aria-label="Quick profile highlights"
            className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start"
          >
            {siteConfig.heroStatusPills.map((pill, idx) => (
              <div
                key={pill}
                className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    idx === 1
                      ? 'bg-[#b45309] dark:bg-amber-400'
                      : 'bg-[#047857] dark:bg-emerald-400'
                  }`}
                  aria-hidden="true"
                />
                <span>{pill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Lightweight mobile (< 768px) scrub inside the centered portrait card with no sticky clipping.
 */
function MobileScrubHero({
  portraitError,
  onPortraitError,
  onVideoError,
}: SharedHeroProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 85%', 'end 25%'],
  });

  const { handleVideoLoadedMetadata } = useVideoScrubController(
    videoRef,
    scrollYProgress,
    0.78
  );

  const videoOpacity = useTransform(scrollYProgress, [0, 0.72, 0.94, 1], [1, 1, 0, 0]);
  const photoOpacity = useTransform(scrollYProgress, [0, 0.7, 0.88, 1], [0, 0, 1, 1]);

  return (
    <section
      id="hero"
      aria-label="Introduction and overview"
      className="relative mx-auto max-w-6xl scroll-mt-28 px-4 pb-16 pt-28 sm:px-6"
    >
      <div className="grid w-full grid-cols-1 items-center gap-10">
        <div>
          <HeroLeftColumn />
        </div>

        <div ref={cardRef} className="relative mx-auto w-full max-w-[390px]">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-zinc-200 bg-white p-3 shadow-tactile-card dark:border-zinc-800 dark:bg-[#121215]">
            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-100 via-[#fafafa] to-emerald-50/70 dark:from-zinc-900 dark:via-[#141418] dark:to-emerald-950/30">
              <motion.div
                style={{ opacity: videoOpacity }}
                className="pointer-events-none absolute inset-0 z-10"
              >
                <video
                  ref={videoRef}
                  src={siteConfig.portraitVideoUrl}
                  poster={siteConfig.portraitUrl}
                  muted
                  playsInline
                  preload="auto"
                  disablePictureInPicture
                  controlsList="nodownload nofullscreen noremoteplayback"
                  aria-label={`${siteConfig.name} portrait turnaround`}
                  onLoadedMetadata={handleVideoLoadedMetadata}
                  onError={onVideoError}
                  className="pointer-events-none h-full w-full origin-[50%_10%] scale-[1.28] transform-gpu object-cover object-[center_18%] contrast-[1.03] saturate-[1.02] will-change-transform"
                />
              </motion.div>

              {!portraitError ? (
                <motion.div
                  style={{ opacity: photoOpacity }}
                  className="absolute inset-0 z-20"
                >
                  <Image
                    src={siteConfig.portraitUrl}
                    alt={`${siteConfig.name} portrait`}
                    fill
                    priority
                    sizes="390px"
                    className="object-cover object-[center_18%]"
                    onError={onPortraitError}
                  />
                </motion.div>
              ) : (
                <div className="absolute inset-0 z-20 flex items-center justify-center">
                  <HeroPortraitFallback />
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-28 bg-gradient-to-t from-zinc-950/30 via-transparent to-transparent"
              />
            </div>

            <a
              href="#contact"
              aria-label="Open contact section to connect"
              className="glass-pill absolute bottom-6 right-6 z-30 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-zinc-900 transition-transform hover:-translate-y-0.5 hover:text-[#047857] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] dark:text-zinc-100 dark:hover:text-emerald-400"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#047857] opacity-60 dark:bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#047857] dark:bg-emerald-400" />
              </span>
              <span>{siteConfig.statusBadge}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div
            role="group"
            aria-label="Quick profile highlights"
            className="mt-3 flex flex-wrap justify-center gap-2"
          >
            {siteConfig.heroStatusPills.map((pill, idx) => (
              <div
                key={pill}
                className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    idx === 1
                      ? 'bg-[#b45309] dark:bg-amber-400'
                      : 'bg-[#047857] dark:bg-emerald-400'
                  }`}
                  aria-hidden="true"
                />
                <span>{pill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Full 3-phase desktop/tablet (>= 768px) cinematic scroll choreography:
 * Phase 1 (0.00 -> 0.65): Full-screen video scrub
 * Phase 2 (0.62 -> 0.90): GPU clip-path + uniform scale dock into Hero portrait slot
 * Phase 3 (0.84 -> 0.98): Seamless crossfade into exact original static portrait.jpg
 */
function DesktopCinematicHero({
  portraitError,
  onPortraitError,
  onVideoError,
}: SharedHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const targetMediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [contentInteractive, setContentInteractive] = useState(false);
  const [skipInteractive, setSkipInteractive] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [hasMeasured, setHasMeasured] = useState(false);
  const [startBoxSize, setStartBoxSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const { heroProgress, setIsFullScreenIntro } = useHeroIntro();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const { handleVideoLoadedMetadata } = useVideoScrubController(
    videoRef,
    scrollYProgress,
    0.65
  );

  // Ensure initial desktop refresh starts cleanly at top (0,0) when there is no URL hash
  useIsomorphicLayoutEffect(() => {
    if (!hasHandledInitialScroll && !window.location.hash) {
      hasHandledInitialScroll = true;
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      window.scrollTo(0, 0);
    }
  }, []);

  // Mark video ready if already buffered (e.g. cached reload)
  useEffect(() => {
    const video = videoRef.current;
    if (video && video.readyState >= 2) {
      setVideoReady(true);
    }
  }, []);

  // Sync shared intro progress with Navbar and FloatingBottomDock
  useIsomorphicLayoutEffect(() => {
    setIsFullScreenIntro(true);
    const initial = scrollYProgress.get();
    heroProgress.set(initial);
    setContentInteractive(initial >= 0.74);
    setSkipInteractive(initial < 0.66);

    const unsubscribe = scrollYProgress.on('change', (latest) => {
      heroProgress.set(latest);
      const interactive = latest >= 0.74;
      const canSkip = latest < 0.66;
      setContentInteractive((prev) => (prev === interactive ? prev : interactive));
      setSkipInteractive((prev) => (prev === canSkip ? prev : canSkip));
    });

    return () => {
      unsubscribe();
      setIsFullScreenIntro(false);
      heroProgress.set(1);
    };
  }, [heroProgress, scrollYProgress, setIsFullScreenIntro]);

  // Framed studio card inset & target slot geometry (all relative to stageRef, pure GPU clip-path + transforms)
  const startTopMV = useMotionValue(40);
  const startRightMV = useMotionValue(56);
  const startBottomMV = useMotionValue(40);
  const startLeftMV = useMotionValue(56);
  const endTopMV = useMotionValue(140);
  const endRightMV = useMotionValue(120);
  const endBottomMV = useMotionValue(140);
  const endLeftMV = useMotionValue(760);

  const shadowScaleXMV = useMotionValue(0.32);
  const shadowScaleYMV = useMotionValue(0.72);

  const videoFinalDxMV = useMotionValue(0);
  const videoFinalDyMV = useMotionValue(0);
  const videoFinalScaleMV = useMotionValue(1);

  const measureSlot = useCallback(() => {
    const stage = stageRef.current;
    const target = targetMediaRef.current;
    if (!stage || !target) return;

    const stageRect = stage.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    if (stageRect.width === 0 || stageRect.height === 0 || targetRect.width === 0) {
      return;
    }

    // Match fallback CSS classes: inset-x-6 inset-y-8 lg:inset-x-14 lg:inset-y-10
    const isLg = stageRect.width >= 1024;
    const startLeft = isLg ? 56 : 24;
    const startRight = startLeft;
    const startTop = isLg ? 40 : 32;
    const startBottom = startTop;
    const startW = Math.max(1, stageRect.width - startLeft - startRight);
    const startH = Math.max(1, stageRect.height - startTop - startBottom);

    const endLeft = Math.max(0, targetRect.left - stageRect.left);
    const endTop = Math.max(0, targetRect.top - stageRect.top);
    const endRight = Math.max(0, stageRect.width - (endLeft + targetRect.width));
    const endBottom = Math.max(0, stageRect.height - (endTop + targetRect.height));
    const endW = targetRect.width;
    const endH = targetRect.height;

    // Match portrait.jpg head/shoulder scale (~1.28x relative to 16:9 crop) anchored at top-of-hair (10%)
    const baseScale = Math.max(endH / stageRect.height, endW / stageRect.width);
    const finalScale = baseScale * 1.28;
    const finalDx = endLeft + endW / 2 - stageRect.width / 2;
    const finalDy = endTop + 0.1 * endH - 0.1 * stageRect.height;

    startTopMV.set(startTop);
    startRightMV.set(startRight);
    startBottomMV.set(startBottom);
    startLeftMV.set(startLeft);
    endTopMV.set(endTop);
    endRightMV.set(endRight);
    endBottomMV.set(endBottom);
    endLeftMV.set(endLeft);

    shadowScaleXMV.set(endW / startW);
    shadowScaleYMV.set(endH / startH);

    videoFinalDxMV.set(finalDx);
    videoFinalDyMV.set(finalDy);
    videoFinalScaleMV.set(finalScale);

    setStartBoxSize((prev) =>
      prev && prev.width === startW && prev.height === startH
        ? prev
        : { width: startW, height: startH }
    );
    setHasMeasured(true);
  }, [
    endBottomMV,
    endLeftMV,
    endRightMV,
    endTopMV,
    shadowScaleXMV,
    shadowScaleYMV,
    startBottomMV,
    startLeftMV,
    startRightMV,
    startTopMV,
    videoFinalDxMV,
    videoFinalDyMV,
    videoFinalScaleMV,
  ]);

  useIsomorphicLayoutEffect(() => {
    measureSlot();
    const stage = stageRef.current;
    const target = targetMediaRef.current;
    if (!stage || !target) return;

    const observer = new ResizeObserver(measureSlot);
    observer.observe(stage);
    observer.observe(target);
    window.addEventListener('resize', measureSlot, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measureSlot);
    };
  }, [measureSlot]);

  const handleSkipIntro = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;
    const scrollable = Math.max(0, section.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: section.offsetTop + scrollable * 0.96,
      behavior: 'smooth',
    });
  }, []);

  // Studio backdrop fades cleanly into the page surface as the card docks
  const studioBgOpacity = useTransform(
    scrollYProgress,
    [0, 0.72, 0.9, 1],
    [1, 1, 0, 0]
  );

  // Subtle display watermark inside studio card fades before docking begins
  const watermarkOpacity = useTransform(
    scrollYProgress,
    [0, 0.52, 0.65, 1],
    [1, 1, 0, 0]
  );

  // Phase 1 editorial overlays (fade out cleanly over 0.62 -> 0.72)
  const introOverlayOpacity = useTransform(
    scrollYProgress,
    [0, 0.62, 0.72, 1],
    [1, 1, 0, 0]
  );
  const progressBarScaleX = useTransform(scrollYProgress, [0, 0.65], [0, 1]);

  // Bottom-left caption transition as Ashwin turns
  const captionOneOpacity = useTransform(
    scrollYProgress,
    [0, 0.28, 0.36, 1],
    [1, 1, 0, 0]
  );
  const captionOneY = useTransform(scrollYProgress, [0, 0.28, 0.36], [0, 0, -8]);
  const captionTwoOpacity = useTransform(
    scrollYProgress,
    [0, 0.33, 0.41, 0.62, 0.72, 1],
    [0, 0, 1, 1, 0, 0]
  );
  const captionTwoY = useTransform(scrollYProgress, [0.33, 0.41], [8, 0]);

  // Phase 2 framed card morph (0.62 -> 0.88) completes BEFORE the crossfade starts
  const morphProgress = useTransform(
    scrollYProgress,
    [0, 0.62, 0.74, 0.83, 0.88, 1],
    [0, 0, 0.65, 0.95, 1, 1]
  );

  // Pure GPU clip-path morph (zero width/height layout thrashing during scroll)
  const clipTop = useTransform(
    [morphProgress, startTopMV, endTopMV],
    ([t, s, e]: number[]) => s + t * (e - s)
  );
  const clipRight = useTransform(
    [morphProgress, startRightMV, endRightMV],
    ([t, s, e]: number[]) => s + t * (e - s)
  );
  const clipBottom = useTransform(
    [morphProgress, startBottomMV, endBottomMV],
    ([t, s, e]: number[]) => s + t * (e - s)
  );
  const clipLeft = useTransform(
    [morphProgress, startLeftMV, endLeftMV],
    ([t, s, e]: number[]) => s + t * (e - s)
  );
  const clipRadius = useTransform(morphProgress, [0, 1], [28, 16]);
  const clipPath = useMotionTemplate`inset(${clipTop}px ${clipRight}px ${clipBottom}px ${clipLeft}px round ${clipRadius}px)`;

  // GPU shadow plate behind Layer B (translates/scales cleanly without width/height mutations)
  const shadowX = useTransform(
    [morphProgress, startLeftMV, endLeftMV],
    ([t, s, e]: number[]) => s + t * (e - s)
  );
  const shadowY = useTransform(
    [morphProgress, startTopMV, endTopMV],
    ([t, s, e]: number[]) => s + t * (e - s)
  );
  const shadowScaleX = useTransform(
    [morphProgress, shadowScaleXMV],
    ([t, endS]: number[]) => 1 + t * (endS - 1)
  );
  const shadowScaleY = useTransform(
    [morphProgress, shadowScaleYMV],
    ([t, endS]: number[]) => 1 + t * (endS - 1)
  );
  const shadowPlateOpacity = useTransform(
    scrollYProgress,
    [0, 0.78, 0.88, 1],
    [1, 1, 0, 0]
  );

  // GPU inner video focal transform matching portrait.jpg framing on dock
  const videoX = useTransform(
    [morphProgress, videoFinalDxMV],
    ([t, endDx]: number[]) => t * endDx
  );
  const videoY = useTransform(
    [morphProgress, videoFinalDyMV],
    ([t, endDy]: number[]) => t * endDy
  );
  const videoScale = useTransform(
    [morphProgress, videoFinalScaleMV],
    ([t, endS]: number[]) => 1 + t * (endS - 1)
  );

  // Content & card chrome fade/lift (0.72 -> 0.90) as card settles into right column
  const leftOpacity = useTransform(scrollYProgress, [0, 0.72, 0.9, 1], [0, 0, 1, 1]);
  const leftY = useTransform(scrollYProgress, [0, 0.72, 0.9, 1], [22, 22, 0, 0]);

  const cardShellOpacity = useTransform(
    scrollYProgress,
    [0, 0.74, 0.88, 1],
    [0, 0, 1, 1]
  );

  const badgesOpacity = useTransform(
    scrollYProgress,
    [0, 0.76, 0.92, 1],
    [0, 0, 1, 1]
  );
  const badgesY = useTransform(scrollYProgress, [0, 0.76, 0.92, 1], [14, 14, 0, 0]);

  // Phase 3 crisp post-dock crossfade (0.88 -> 0.96) — eliminates double-face ghosting
  const photoOpacity = useTransform(scrollYProgress, [0, 0.88, 0.9, 1], [0, 0, 1, 1]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.89, 0.96, 1], [1, 1, 0, 0]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Introduction and overview"
      className="relative min-h-[260vh] scroll-mt-28"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-screen w-full items-center overflow-hidden"
      >
        {/* Studio Backdrop Layer (fades out cleanly as card docks so page transition is seamless) */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: studioBgOpacity }}
          className="pointer-events-none absolute inset-0 z-0 bg-[#f4f7f6] dark:bg-zinc-950"
        >
          {/* Soft radial emerald studio glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,rgba(5,150,105,0.10),transparent_70%)] dark:bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,rgba(16,185,129,0.14),transparent_70%)]" />
          {/* Delicate architectural dot grid texture */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(9,9,11,0.08)_1px,transparent_1px)] [background-size:24px_24px] dark:bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)]" />
        </motion.div>

        {/* Layer A: Standard Hero Grid (left text at z-30 above docking Layer B; right target card at z-10) */}
        <div className="relative mx-auto grid w-full max-w-6xl grid-cols-12 items-center gap-6 px-6 md:gap-8 md:pt-16 lg:gap-10 lg:px-8 lg:pt-20">
          {/* Left Column (z-30 so docking video card never overlaps the heading) */}
          <motion.div
            style={{ opacity: leftOpacity, y: leftY }}
            className={`relative z-30 col-span-7 ${
              contentInteractive ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <HeroLeftColumn compact />
          </motion.div>

          {/* Right Column: card + corner badge in its own relative box; 3 status pills cleanly BELOW the card */}
          <div className="col-span-5 ml-auto w-full max-w-[310px] lg:max-w-[368px]">
            <div className="relative">
              <motion.div
                style={{ opacity: cardShellOpacity }}
                className="relative z-10 aspect-[4/5] w-full rounded-3xl border border-zinc-200 bg-white p-3 shadow-tactile-card dark:border-zinc-800 dark:bg-[#121215]"
              >
                <div
                  ref={targetMediaRef}
                  className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#dce4e9] dark:bg-[#0f172a]"
                >
                  {!portraitError ? (
                    <motion.div
                      style={{ opacity: photoOpacity }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={siteConfig.portraitUrl}
                        alt={`${siteConfig.name} portrait`}
                        fill
                        priority
                        sizes="(max-width: 1024px) 310px, 368px"
                        className="object-cover object-[center_18%]"
                        onError={onPortraitError}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      style={{ opacity: photoOpacity }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <HeroPortraitFallback />
                    </motion.div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-zinc-950/30 via-transparent to-transparent"
                  />
                </div>
              </motion.div>

              {/* Floating Corner Action Badge over bottom-right shirt area (z-30, above Layer B) */}
              <motion.a
                href="#contact"
                aria-label="Open contact section to connect"
                style={{ opacity: badgesOpacity, y: badgesY }}
                className={`glass-pill absolute bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:text-[#047857] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] dark:text-zinc-100 dark:hover:text-emerald-400 ${
                  contentInteractive ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#047857] opacity-60 dark:bg-emerald-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#047857] dark:bg-emerald-400" />
                </span>
                <span>{siteConfig.statusBadge}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.a>
            </div>

            {/* 3 Profile Highlight Pills cleanly BELOW the portrait card (zero face overlap) */}
            <motion.div
              role="group"
              aria-label="Quick profile highlights"
              style={{ opacity: badgesOpacity, y: badgesY }}
              className={`relative z-30 mt-3 flex flex-wrap gap-2 ${
                contentInteractive ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              {siteConfig.heroStatusPills.map((pill, idx) => (
                <div
                  key={pill}
                  className="glass-pill inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200"
                >
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      idx === 1
                        ? 'bg-[#b45309] dark:bg-amber-400'
                        : 'bg-[#047857] dark:bg-emerald-400'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{pill}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* GPU Studio Shadow Plate behind Layer B (translates/scales cleanly without width/height mutations) */}
        <motion.div
          aria-hidden="true"
          style={
            hasMeasured && startBoxSize
              ? {
                  width: startBoxSize.width,
                  height: startBoxSize.height,
                  x: shadowX,
                  y: shadowY,
                  scaleX: shadowScaleX,
                  scaleY: shadowScaleY,
                  opacity: shadowPlateOpacity,
                  transformOrigin: 'top left',
                }
              : { opacity: shadowPlateOpacity }
          }
          className={`pointer-events-none absolute z-[19] transform-gpu rounded-[28px] bg-[#dce4e9] shadow-[0_32px_80px_-20px_rgba(9,9,11,0.22),0_12px_28px_-12px_rgba(4,120,87,0.12)] will-change-transform dark:bg-[#0f172a] dark:shadow-[0_32px_80px_-20px_rgba(0,0,0,0.65),0_12px_32px_-12px_rgba(16,185,129,0.14)] ${
            hasMeasured
              ? 'left-0 top-0'
              : 'inset-x-6 inset-y-8 lg:inset-x-14 lg:inset-y-10'
          }`}
        />

        {/* Layer B: Pure GPU clip-path morphing studio video (zero layout thrashing) */}
        <motion.div
          style={
            hasMeasured
              ? {
                  clipPath,
                  opacity: videoOpacity,
                }
              : { opacity: videoOpacity }
          }
          className={`pointer-events-none absolute z-20 transform-gpu overflow-hidden bg-[#dce4e9] will-change-[clip-path,opacity] dark:bg-[#0f172a] ${
            hasMeasured
              ? 'inset-0'
              : 'inset-x-6 inset-y-8 rounded-[28px] lg:inset-x-14 lg:inset-y-10'
          }`}
        >
          <motion.div
            style={
              hasMeasured
                ? {
                    x: videoX,
                    y: videoY,
                    scale: videoScale,
                    transformOrigin: '50% 10%',
                  }
                : undefined
            }
            className="h-full w-full transform-gpu will-change-transform"
          >
            <video
              ref={videoRef}
              src={siteConfig.portraitVideoUrl}
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              controlsList="nodownload nofullscreen noremoteplayback"
              aria-label={`${siteConfig.name} scroll-scrubbed portrait turnaround`}
              onLoadedMetadata={handleVideoLoadedMetadata}
              onLoadedData={() => setVideoReady(true)}
              onError={onVideoError}
              className={`pointer-events-none h-full w-full transform-gpu object-cover object-[center_18%] contrast-[1.03] saturate-[1.02] transition-opacity duration-[350ms] ease-out will-change-transform ${
                videoReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </motion.div>

          {/* Subtle Oversized Display Watermark along the bottom edge (fades out before docking) */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: watermarkOpacity }}
            className="pointer-events-none absolute inset-x-0 bottom-12 flex select-none justify-center overflow-hidden lg:bottom-14"
          >
            <span className="text-[clamp(4.5rem,13vw,11rem)] font-extrabold leading-none tracking-[-0.06em] text-white/[0.16] dark:text-white/[0.12]">
              ASHVIN
            </span>
          </motion.div>
        </motion.div>

        {/* Layer C: High-Contrast Editorial Intro Overlays aligned inside framed stage margins */}
        <motion.div
          style={{ opacity: introOverlayOpacity }}
          className="pointer-events-none absolute inset-0 z-30"
        >
          {/* Studio Vignette, Bottom Scrim, Outer 1px Border & Inner Hairline Bevel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 inset-y-8 overflow-hidden rounded-[28px] border border-white/60 dark:border-white/10 lg:inset-x-14 lg:inset-y-10"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_54%,rgba(9,9,11,0.22)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-zinc-950/45 via-zinc-950/15 to-transparent" />
            <div className="absolute inset-3 rounded-[20px] border border-white/25 dark:border-white/10" />
          </div>
          {/* Top-left monospaced eyebrow */}
          <div className="absolute left-10 top-12 lg:left-20 lg:top-16">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-900/10 bg-white/80 px-3.5 py-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-zinc-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-zinc-950/75 dark:text-zinc-100">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#047857] dark:bg-emerald-400"
                aria-hidden="true"
              />
              ASHWIN K. — AI &amp; SYSTEMS
            </span>
          </div>

          {/* Compact Top-Right Liquid-Glass Capsule: Scroll to explore ↓ | Skip intro */}
          <div className="absolute right-10 top-12 lg:right-20 lg:top-16">
            <div className="relative overflow-hidden rounded-full border border-white/45 bg-white/20 px-3 py-1.5 text-white shadow-[0_10px_32px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-xl dark:border-white/20 dark:bg-zinc-950/45">
              {/* Subtle readability glaze for WCAG AA contrast on Light studio backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-zinc-950/35 dark:bg-transparent"
              />

              {/* Subtle animated specular sheen sweep */}
              <motion.div
                aria-hidden="true"
                animate={{ x: ['-120%', '220%'] }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  repeatDelay: 2.5,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />

              {/* Capsule Controls */}
              <div className="relative z-10 flex items-center gap-2.5 whitespace-nowrap">
                <div
                  aria-hidden="true"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-white"
                >
                  <span>Scroll to explore</span>
                  <ArrowDown className="h-3 w-3 animate-bounce" aria-hidden="true" />
                </div>

                <span aria-hidden="true" className="h-3 w-px bg-white/25" />

                <button
                  type="button"
                  onClick={handleSkipIntro}
                  disabled={!skipInteractive}
                  className={`rounded-full border border-white/20 bg-zinc-950/60 px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#047857] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 disabled:opacity-50 ${
                    skipInteractive ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  Skip intro
                </button>
              </div>

              {/* Integrated bottom-edge emerald scroll progress track */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-white/15"
              >
                <motion.div
                  style={{ scaleX: progressBarScaleX, transformOrigin: 'left' }}
                  className="h-full w-full bg-gradient-to-r from-[#047857] via-emerald-400 to-emerald-300"
                />
              </div>
            </div>
          </div>

          {/* Bottom-left liquid-glass caption chip (high contrast in both Light & Dark modes) */}
          <div
            aria-hidden="true"
            className="absolute bottom-12 left-10 lg:bottom-14 lg:left-16"
          >
            <div className="rounded-2xl border border-white/20 bg-zinc-950/65 px-4 py-3 text-white shadow-[0_8px_32px_rgba(0,0,0,0.22)] backdrop-blur-xl">
              <div className="relative h-12 w-[225px] lg:w-[275px]">
                <motion.div
                  style={{ opacity: captionOneOpacity, y: captionOneY }}
                  className="absolute inset-0 flex flex-col justify-center"
                >
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    01 / PROFILE
                  </span>
                  <p className="mt-0.5 truncate text-sm font-semibold tracking-tight text-white lg:text-base">
                    AI &amp; Full-Stack Developer
                  </p>
                </motion.div>

                <motion.div
                  style={{ opacity: captionTwoOpacity, y: captionTwoY }}
                  className="absolute inset-0 flex flex-col justify-center"
                >
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-amber-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    02 / ENGINEERING
                  </span>
                  <p className="mt-0.5 truncate text-sm font-semibold tracking-tight text-white lg:text-base">
                    Turning ideas into reliable systems
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [videoError, setVideoError] = useState(false);
  const [portraitError, setPortraitError] = useState(false);
  const [viewportMode, setViewportMode] = useState<'pending' | 'desktop' | 'mobile'>(
    'pending'
  );

  useIsomorphicLayoutEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const updateMode = () => {
      setViewportMode(mq.matches ? 'desktop' : 'mobile');
    };

    updateMode();
    mq.addEventListener('change', updateMode);
    return () => mq.removeEventListener('change', updateMode);
  }, []);

  if (prefersReducedMotion || videoError || viewportMode === 'pending') {
    return (
      <StaticHero
        portraitError={portraitError}
        onPortraitError={() => setPortraitError(true)}
      />
    );
  }

  if (viewportMode === 'desktop') {
    return (
      <DesktopCinematicHero
        portraitError={portraitError}
        onPortraitError={() => setPortraitError(true)}
        onVideoError={() => setVideoError(true)}
      />
    );
  }

  return (
    <MobileScrubHero
      portraitError={portraitError}
      onPortraitError={() => setPortraitError(true)}
      onVideoError={() => setVideoError(true)}
    />
  );
}
