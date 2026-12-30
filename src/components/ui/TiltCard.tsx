'use client';

import React, { useEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  perspective?: number;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export function TiltCard({
  children,
  className = '',
  maxTilt = 6,
  perspective = 1000,
}: TiltCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const touchResetTimerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const clearTouchResetTimer = () => {
    if (touchResetTimerRef.current !== null) {
      window.clearTimeout(touchResetTimerRef.current);
      touchResetTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearTouchResetTimer();
    };
  }, []);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawGlareX = useMotionValue(50);
  const rawGlareY = useMotionValue(50);
  const rawGlareOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, {
    stiffness: 240,
    damping: 24,
    mass: 0.45,
  });
  const rotateY = useSpring(rawRotateY, {
    stiffness: 240,
    damping: 24,
    mass: 0.45,
  });
  const glareX = useSpring(rawGlareX, {
    stiffness: 240,
    damping: 26,
    mass: 0.4,
  });
  const glareY = useSpring(rawGlareY, {
    stiffness: 240,
    damping: 26,
    mass: 0.4,
  });
  const glareOpacity = useSpring(rawGlareOpacity, {
    stiffness: 220,
    damping: 26,
  });

  const lightGlareBackground = useMotionTemplate`radial-gradient(480px circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.06) 38%, transparent 72%)`;
  const darkGlareBackground = useMotionTemplate`radial-gradient(480px circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.03) 40%, transparent 72%)`;

  const isInteractivePointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') {
      return false;
    }
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches &&
      e.pointerType !== 'mouse' &&
      e.pointerType !== 'pen'
    ) {
      return false;
    }
    return true;
  };

  const isTouchPress = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return false;
    if (e.pointerType === 'touch') return true;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches &&
      e.pointerType !== 'mouse' &&
      e.pointerType !== 'pen'
    ) {
      return true;
    }
    return false;
  };

  const resetTilt = () => {
    clearTouchResetTimer();
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawGlareOpacity.set(0);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isTouchPress(e) || !containerRef.current) {
      return;
    }

    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nx = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    const ny = clamp((e.clientY - rect.top) / rect.height, 0, 1);
    const touchMaxTilt = Math.min(maxTilt, 2.75);

    let tiltX = clamp(
      (0.5 - ny) * 2 * touchMaxTilt,
      -touchMaxTilt,
      touchMaxTilt
    );
    const tiltY = clamp(
      (nx - 0.5) * 2 * touchMaxTilt,
      -touchMaxTilt,
      touchMaxTilt
    );

    if (Math.hypot(tiltX, tiltY) < 1.2) {
      tiltX = -2.2;
    }

    rawRotateX.set(tiltX);
    rawRotateY.set(tiltY);
    rawGlareX.set(nx * 100);
    rawGlareY.set(ny * 100);
    rawGlareOpacity.set(0.75);

    clearTouchResetTimer();
    touchResetTimerRef.current = window.setTimeout(resetTilt, 420);
  };

  const handlePointerRelease = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isTouchPress(e)) {
      return;
    }
    resetTilt();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isInteractivePointer(e) || !containerRef.current) {
      return;
    }

    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nx = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    const ny = clamp((e.clientY - rect.top) / rect.height, 0, 1);

    rawRotateX.set(clamp((0.5 - ny) * 2 * maxTilt, -maxTilt, maxTilt));
    rawRotateY.set(clamp((nx - 0.5) * 2 * maxTilt, -maxTilt, maxTilt));
    rawGlareX.set(nx * 100);
    rawGlareY.set(ny * 100);
    rawGlareOpacity.set(1);
  };

  const handlePointerLeave = () => {
    resetTilt();
  };

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={containerRef}
      style={{ perspective: `${perspective}px` }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerRelease}
      onPointerCancel={handlePointerRelease}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative rounded-[inherit] will-change-transform"
      >
        {children}

        {/* Clipped GPU-composited specular glare (Light + Dark) */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: glareOpacity }}
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[inherit] ring-1 ring-inset ring-white/55 dark:ring-white/20"
        >
          <motion.div
            style={{ background: lightGlareBackground }}
            className="absolute inset-0 dark:hidden"
          />
          <motion.div
            style={{ background: darkGlareBackground }}
            className="hidden absolute inset-0 dark:block"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
