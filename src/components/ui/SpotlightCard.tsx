'use client';

import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  spotlightColor?: string;
  className?: string;
  contentClassName?: string;
}

export function SpotlightCard({
  children,
  spotlightColor = 'rgba(5, 150, 105, 0.15)',
  className = '',
  contentClassName = '',
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const opacity = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseEnter = () => {
    opacity.set(1);
  };

  const handleMouseLeave = () => {
    opacity.set(0);
  };

  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-200/40 p-px shadow-tactile-card transition-all duration-300 hover:border-[#047857]/30 hover:shadow-tactile-card-hover dark:border-white/10 dark:bg-white/[0.06] dark:shadow-tactile-card-dark dark:hover:border-emerald-500/35 dark:hover:shadow-tactile-card-hover-dark ${className}`}
      {...props}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background,
        }}
      />

      <div
        className={`relative flex h-full flex-col rounded-[15px] bg-white/80 p-6 backdrop-blur-xl dark:bg-zinc-900/70 sm:p-7 ${contentClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
