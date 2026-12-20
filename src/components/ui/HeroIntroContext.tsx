'use client';

import React, { createContext, useContext, useMemo, useState } from 'react';
import { useMotionValue, type MotionValue } from 'framer-motion';

interface HeroIntroContextValue {
  heroProgress: MotionValue<number>;
  isFullScreenIntro: boolean;
  setIsFullScreenIntro: (active: boolean) => void;
}

const HeroIntroContext = createContext<HeroIntroContextValue | null>(null);

export function HeroIntroProvider({ children }: { children: React.ReactNode }) {
  const heroProgress = useMotionValue(1);
  const [isFullScreenIntro, setIsFullScreenIntro] = useState(false);

  const value = useMemo(
    () => ({
      heroProgress,
      isFullScreenIntro,
      setIsFullScreenIntro,
    }),
    [heroProgress, isFullScreenIntro]
  );

  return (
    <HeroIntroContext.Provider value={value}>
      {children}
    </HeroIntroContext.Provider>
  );
}

export function useHeroIntro() {
  const context = useContext(HeroIntroContext);
  if (!context) {
    throw new Error('useHeroIntro must be used within a HeroIntroProvider');
  }
  return context;
}
