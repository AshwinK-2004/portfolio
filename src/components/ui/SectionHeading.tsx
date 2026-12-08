import React from 'react';

interface SectionHeadingProps {
  id?: string;
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
}

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-400">
        <span>{index}</span>
        <span aria-hidden="true" className="h-px w-10 bg-emerald-500/40" />
        <span>{eyebrow}</span>
      </div>

      <h2
        id={id}
        className="mt-4 font-display text-4xl leading-[1.02] tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl"
      >
        {title}
      </h2>

      {description ? (
        <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          {description}
        </p>
      ) : null}
    </div>
  );
}
