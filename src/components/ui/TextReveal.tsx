'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  immediate?: boolean;
}

export function TextReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.62,
  immediate = false,
}: TextRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const transition = {
    duration,
    delay,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <div className={`-mb-[0.12em] overflow-hidden pb-[0.12em] ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0.001 }}
        {...(immediate
          ? { animate: { y: '0%', opacity: 1 } }
          : {
              whileInView: { y: '0%', opacity: 1 },
              viewport: { once: true, amount: 'some' as const },
            })}
        transition={transition}
      >
        {children}
      </motion.div>
    </div>
  );
}

