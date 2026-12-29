'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { Menu, X, ArrowUpRight, Check, Mail } from 'lucide-react';
import { siteConfig } from '@/data/portfolioData';

const navItems = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Writing', href: '#writing' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Connect', href: '#contact' },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedCta, setCopiedCta] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [avatarLoaded, setAvatarLoaded] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const avatarImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (
      avatarImgRef.current?.complete &&
      avatarImgRef.current.naturalWidth > 0
    ) {
      setAvatarLoaded(true);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 240;

      if (window.scrollY < 320) {
        setActiveSection('');
        return;
      }

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  const handleGetInTouch = async () => {
    setMenuOpen(false);
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedCta(true);
      setTimeout(() => setCopiedCta(false), 2600);
    } catch {
      // Fallback safely to scrolling even if clipboard access is unavailable
    }
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      ref={headerRef}
      className="pointer-events-none fixed inset-x-0 top-5 z-50 flex justify-center px-4"
    >
      {/* Skip to main content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:pointer-events-auto focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#047857] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary Navigation"
        className="glass-pill pointer-events-auto flex w-full max-w-4xl items-center justify-between gap-2 rounded-full px-2.5 py-2 sm:w-auto sm:gap-3.5 sm:px-3"
      >
        {/* Left: Compact menu trigger + circular portrait avatar (/images/portrait.jpg with AK fallback) */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="btn-icon h-9 w-9"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="floating-nav-drawer"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <a
            href="#hero"
            aria-label={`${siteConfig.name} — Back to top`}
            className="group relative flex items-center rounded-full p-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
          >
            <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#047857] via-emerald-600 to-[#b45309] p-[1.5px] shadow-sm transition-transform duration-200 group-hover:scale-105">
              <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-zinc-950 font-mono text-xs font-bold tracking-tight text-white dark:bg-zinc-900">
                {!avatarError ? (
                  <>
                    {!avatarLoaded && (
                      <span
                        aria-hidden="true"
                        className="skeleton-shimmer pointer-events-none absolute inset-0 z-10 rounded-full motion-reduce:animate-none"
                      />
                    )}
                    <Image
                      ref={avatarImgRef}
                      src="/images/portrait.jpg"
                      alt={`${siteConfig.name} avatar`}
                      fill
                      sizes="36px"
                      className={`object-cover object-top transition-opacity duration-300 ${
                        avatarLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                      onLoad={() => setAvatarLoaded(true)}
                      onError={() => {
                        setAvatarError(true);
                        setAvatarLoaded(true);
                      }}
                    />
                  </>
                ) : (
                  siteConfig.initials
                )}
              </span>
            </span>
          </a>
        </div>

        {/* Center Links */}
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const sectionId = item.href.substring(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-2.5 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] lg:px-3 ${
                  isActive
                    ? 'text-zinc-950 dark:text-white'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeGlassNavPill"
                    className="absolute inset-0 -z-10 rounded-full bg-zinc-900/[0.06] dark:bg-white/10"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right: Theme Toggle + High-contrast Get in touch CTA (scrolls to #contact & copies email) */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <MagneticButton>
            <button
              type="button"
              onClick={handleGetInTouch}
              aria-live="polite"
              className="group/navcta inline-flex shrink-0 items-center gap-1.5 rounded-full bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all active:scale-[0.97] hover:bg-[#047857] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 dark:bg-white dark:text-zinc-950 dark:hover:bg-emerald-400 dark:hover:text-zinc-950 dark:focus-visible:ring-offset-zinc-950 sm:px-4 sm:text-sm"
            >
              {copiedCta ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-[#047857]" aria-hidden="true" />
                  <span>Email copied!</span>
                </>
              ) : (
                <>
                  <span>Get in touch</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover/navcta:-translate-y-0.5 group-hover/navcta:translate-x-0.5"
                    aria-hidden="true"
                  />
                </>
              )}
            </button>
          </MagneticButton>
        </div>
      </nav>

      {/* Dropdown / Mobile Drawer below the glass pill */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="floating-nav-drawer"
            role="dialog"
            aria-label="Quick navigation drawer"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="glass-pill pointer-events-auto absolute top-[4.6rem] mx-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl p-4"
          >
            <div className="mb-3 flex items-center justify-between border-b border-zinc-200/80 pb-3 dark:border-zinc-800">
              <div>
                <p className="font-handwriting text-xl font-bold leading-none text-[#047857] dark:text-emerald-400">
                  Navigate
                </p>
                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                  {siteConfig.name} • Colombo, LK
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#047857]/10 px-2.5 py-1 text-xs font-medium text-[#047857] dark:bg-emerald-500/15 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[#047857] dark:bg-emerald-400" />
                {siteConfig.statusBadge}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-zinc-800 transition-colors hover:bg-zinc-100 hover:text-[#047857] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] dark:text-zinc-200 dark:hover:bg-zinc-800/80 dark:hover:text-emerald-400"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                </a>
              ))}
            </div>

            <div className="mt-3 border-t border-zinc-200/80 pt-3 dark:border-zinc-800">
              <button
                type="button"
                onClick={handleGetInTouch}
                className="btn-primary w-full px-4 py-2.5 text-sm"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Get in touch &amp; copy email</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
