import React from 'react';

interface ProjectDiagramProps {
  slug: string;
}

function LoadMateDiagram() {
  return (
    <div className="space-y-2 font-mono">
      <div className="grid grid-cols-3 gap-1.5 text-center">
        {[
          { step: '01', label: 'INGEST' },
          { step: '02', label: 'SCORE' },
          { step: '03', label: 'TX LOCK' },
        ].map((stage, idx) => (
          <div
            key={stage.step}
            className={`rounded-md border px-1.5 py-1.5 ${
              idx === 2
                ? 'border-[#047857]/40 bg-[#047857]/10 text-[#047857] dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300'
                : 'border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-700/80 dark:bg-zinc-800/70 dark:text-zinc-300'
            }`}
          >
            <span className="block text-[10px] font-semibold tracking-wider sm:text-xs">
              {stage.step} {stage.label}
            </span>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-lg bg-zinc-950 px-2.5 py-2 text-[11px] leading-snug text-zinc-200 sm:text-xs">
        <code className="block whitespace-nowrap">
          <span className="text-emerald-400">SELECT</span> id{' '}
          <span className="text-emerald-400">FROM</span> vehicles{' '}
          <span className="text-emerald-400">WHERE</span> id = ?{' '}
          <span className="text-amber-300">FOR UPDATE</span>;
        </code>
      </div>
    </div>
  );
}

function AutoSpareDiagram() {
  return (
    <svg
      viewBox="0 0 320 112"
      role="img"
      aria-label="Normalized EER mini-map linking Suppliers, Categories, Spare Parts, and Orders"
      className="h-auto w-full"
    >
      <path
        d="M 96 26 L 128 26 L 128 54 L 154 54"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-zinc-400 dark:text-zinc-600"
      />
      <path
        d="M 96 86 L 128 86 L 128 54"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-zinc-400 dark:text-zinc-600"
      />
      <path
        d="M 248 54 L 266 54 L 266 86 L 248 86"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="3 3"
        className="text-[#047857] dark:text-emerald-400"
      />

      <text x="104" y="21" className="fill-zinc-600 font-mono text-[9px] dark:fill-zinc-400">
        1:N
      </text>
      <text x="104" y="99" className="fill-zinc-600 font-mono text-[9px] dark:fill-zinc-400">
        1:N
      </text>

      <rect x="4" y="8" width="92" height="36" rx="6" className="fill-zinc-50 stroke-zinc-300 dark:fill-zinc-800/80 dark:stroke-zinc-700" strokeWidth="1.25" />
      <text x="12" y="23" className="fill-[#047857] font-mono text-[9px] font-semibold dark:fill-emerald-400">
        SUPPLIERS
      </text>
      <text x="12" y="36" className="fill-zinc-600 font-mono text-[8.5px] dark:fill-zinc-400">
        PK supplier_id
      </text>

      <rect x="4" y="68" width="92" height="36" rx="6" className="fill-zinc-50 stroke-zinc-300 dark:fill-zinc-800/80 dark:stroke-zinc-700" strokeWidth="1.25" />
      <text x="12" y="83" className="fill-[#047857] font-mono text-[9px] font-semibold dark:fill-emerald-400">
        CATEGORIES
      </text>
      <text x="12" y="96" className="fill-zinc-600 font-mono text-[8.5px] dark:fill-zinc-400">
        PK category_id
      </text>

      <rect x="154" y="24" width="94" height="48" rx="6" className="fill-emerald-50 stroke-[#047857]/50 dark:fill-emerald-950/40 dark:stroke-emerald-500/45" strokeWidth="1.25" />
      <text x="162" y="39" className="fill-[#047857] font-mono text-[9px] font-semibold dark:fill-emerald-300">
        SPARE_PARTS
      </text>
      <text x="162" y="52" className="fill-zinc-700 font-mono text-[8.5px] dark:fill-zinc-300">
        PK part_id
      </text>
      <text x="162" y="64" className="fill-zinc-600 font-mono text-[8px] dark:fill-zinc-400">
        FK sup_id, cat_id
      </text>

      <rect x="154" y="78" width="94" height="28" rx="6" className="fill-zinc-50 stroke-zinc-300 dark:fill-zinc-800/80 dark:stroke-zinc-700" strokeWidth="1.25" />
      <text x="162" y="95" className="fill-zinc-800 font-mono text-[8.5px] font-semibold dark:fill-zinc-200">
        ORDERS · FK part_id
      </text>
    </svg>
  );
}

function ShoppersMlDiagram() {
  return (
    <div className="grid grid-cols-2 gap-2 font-mono">
      <div className="rounded-lg border border-amber-500/25 bg-[#f7ede2]/60 p-2 dark:border-amber-500/30 dark:bg-amber-950/25">
        <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#92400e] dark:text-amber-400 sm:text-xs">
          Raw
        </span>
        <svg viewBox="0 0 110 46" aria-hidden="true" className="mt-0.5 h-10 w-full">
          <line x1="4" y1="42" x2="106" y2="42" className="stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1" />
          <path
            d="M 6 42 C 10 4, 20 8, 34 26 C 48 39, 72 41, 104 41.5 L 104 42 Z"
            className="fill-[#b45309]/20 dark:fill-amber-500/25"
          />
          <path
            d="M 6 42 C 10 4, 20 8, 34 26 C 48 39, 72 41, 104 41.5"
            fill="none"
            strokeWidth="1.75"
            className="stroke-[#b45309] dark:stroke-amber-400"
          />
        </svg>
      </div>

      <div className="rounded-lg border border-[#047857]/30 bg-emerald-50/70 p-2 dark:border-emerald-500/30 dark:bg-emerald-950/25">
        <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#047857] dark:text-emerald-400 sm:text-xs">
          np.log1p
        </span>
        <svg viewBox="0 0 110 46" aria-hidden="true" className="mt-0.5 h-10 w-full">
          <line x1="4" y1="42" x2="106" y2="42" className="stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1" />
          <path
            d="M 6 42 C 24 40, 36 8, 55 8 C 74 8, 86 40, 104 42 Z"
            className="fill-[#047857]/20 dark:fill-emerald-500/25"
          />
          <path
            d="M 6 42 C 24 40, 36 8, 55 8 C 74 8, 86 40, 104 42"
            fill="none"
            strokeWidth="1.75"
            className="stroke-[#047857] dark:stroke-emerald-400"
          />
        </svg>
      </div>
    </div>
  );
}

function Esp32Diagram() {
  const topLeds = Array.from({ length: 10 });
  const sideLeds = Array.from({ length: 4 });

  return (
    <div className="space-y-2 font-mono">
      <div className="mx-auto flex w-full max-w-[230px] flex-col items-center">
        <div className="mb-1 flex w-full justify-between px-4" aria-hidden="true">
          {topLeds.map((_, i) => (
            <span
              key={`t-${i}`}
              className={`h-1 w-2.5 rounded-sm ${
                i < 3
                  ? 'bg-[#047857]/80 dark:bg-emerald-400'
                  : i < 7
                  ? 'bg-[#b45309]/80 dark:bg-amber-400'
                  : 'bg-[#047857]/65 dark:bg-emerald-500'
              }`}
            />
          ))}
        </div>

        <div className="flex w-full items-center gap-1">
          <div className="flex flex-col gap-1" aria-hidden="true">
            {sideLeds.map((_, i) => (
              <span
                key={`l-${i}`}
                className="h-2 w-1 rounded-sm bg-[#047857]/75 dark:bg-emerald-400"
              />
            ))}
          </div>

          <div className="flex h-12 flex-1 flex-col items-center justify-center rounded-md border border-zinc-700 bg-zinc-950 px-2 text-center">
            <span className="text-[10px] font-semibold tracking-wider text-emerald-400 sm:text-xs">
              ESP32-D0WD-V3
            </span>
            <span className="text-[10px] text-zinc-300">
              Prismatik · 60 LEDs
            </span>
          </div>

          <div className="flex flex-col gap-1" aria-hidden="true">
            {sideLeds.map((_, i) => (
              <span
                key={`r-${i}`}
                className="h-2 w-1 rounded-sm bg-[#b45309]/80 dark:bg-amber-400"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] sm:text-xs">
        <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
          HDR
        </span>
        <span className="text-zinc-400" aria-hidden="true">
          →
        </span>
        <span className="rounded bg-[#047857]/10 px-1.5 py-0.5 font-semibold text-[#047857] dark:bg-emerald-500/15 dark:text-emerald-300">
          RGB × 60
        </span>
        <span className="text-zinc-400" aria-hidden="true">
          →
        </span>
        <span className="rounded bg-[#f7ede2] px-1.5 py-0.5 font-semibold text-[#92400e] dark:bg-amber-500/15 dark:text-amber-300">
          IDLE
        </span>
      </div>
    </div>
  );
}

export function ProjectDiagram({ slug }: ProjectDiagramProps) {
  switch (slug) {
    case 'loadmate':
      return <LoadMateDiagram />;
    case 'auto-spare-pro':
      return <AutoSpareDiagram />;
    case 'online-shoppers-ml':
      return <ShoppersMlDiagram />;
    case 'esp32-backlight':
      return <Esp32Diagram />;
    default:
      return null;
  }
}
