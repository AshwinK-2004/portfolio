import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'emerald' | 'amber' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({
  children,
  variant = 'default',
  size = 'sm',
  className = '',
}: BadgeProps) {
  const baseClasses =
    'inline-flex items-center font-medium rounded-full transition-colors';

  const sizeClasses =
    size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3.5 py-1 text-xs sm:text-sm';

  const variantClasses = {
    default:
      'bg-zinc-100 text-zinc-700 border border-zinc-200/90 dark:bg-zinc-800/90 dark:text-zinc-300 dark:border-zinc-700/70',
    emerald:
      'bg-[#059669]/10 text-[#047857] border border-[#059669]/20 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
    amber:
      'bg-[#d97706]/10 text-[#b45309] border border-[#d97706]/25 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
    outline:
      'bg-transparent text-zinc-600 border border-zinc-300/90 dark:text-zinc-400 dark:border-zinc-700',
  }[variant];

  return (
    <span className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}>
      {children}
    </span>
  );
}
