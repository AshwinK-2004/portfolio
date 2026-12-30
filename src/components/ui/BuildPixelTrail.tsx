'use client';

import React, { useEffect, useRef } from 'react';

const CELL_SIZE = 18;
const CELL_GAP = 2;
const CELL_RADIUS = 3;
const HOLD_RATIO = 0.15;
const MAX_INTERPOLATION_STEPS = 12;

const LIGHT_PALETTE = [
  '#d1fae5',
  '#a7f3d0',
  '#6ee7b7',
  '#34d399',
  '#10b981',
  '#047857',
] as const;

const DARK_PALETTE = [
  '#064e3b',
  '#047857',
  '#059669',
  '#10b981',
  '#34d399',
] as const;

const LIGHT_GRID_COLOR = 'rgba(228, 228, 231, 0.72)';
const DARK_GRID_COLOR = 'rgba(255, 255, 255, 0.05)';

const NEIGHBOR_OFFSETS: ReadonlyArray<readonly [number, number]> = [
  [-1, -1],
  [0, -1],
  [1, -1],
  [-1, 0],
  [1, 0],
  [-1, 1],
  [0, 1],
  [1, 1],
];

type PixelCell = {
  col: number;
  row: number;
  createdAt: number;
  duration: number;
  shadeIndex: number;
  maxAlpha: number;
};

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fill();
}

export function BuildPixelTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isDark = document.documentElement.classList.contains('dark');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    const coarseQuery = window.matchMedia('(pointer: coarse)');
    let isCoarse = coarseQuery.matches;
    let isVisible = true;

    const activeCells = new Map<string, PixelCell>();
    let rafId: number | null = null;
    let ambientTimer: number | null = null;
    let lastCell: { col: number; row: number } | null = null;

    const drawGrid = () => {
      if (width <= 0 || height <= 0) return;

      ctx.strokeStyle = isDark ? DARK_GRID_COLOR : LIGHT_GRID_COLOR;
      ctx.lineWidth = 1;
      ctx.beginPath();

      for (let x = CELL_SIZE; x < width; x += CELL_SIZE) {
        const lineX = x + 0.5;
        ctx.moveTo(lineX, 0);
        ctx.lineTo(lineX, height);
      }

      for (let y = CELL_SIZE; y < height; y += CELL_SIZE) {
        const lineY = y + 0.5;
        ctx.moveTo(0, lineY);
        ctx.lineTo(width, lineY);
      }

      ctx.stroke();
    };

    const renderFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      drawGrid();

      if (activeCells.size > 0) {
        const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
        const baseSize = CELL_SIZE - CELL_GAP * 2;

        activeCells.forEach((cell, key) => {
          const elapsed = now - cell.createdAt;
          if (elapsed >= cell.duration) {
            activeCells.delete(key);
            return;
          }

          const progress = Math.max(0, elapsed / cell.duration);
          let alpha = cell.maxAlpha;
          let scale = 1;

          if (progress > HOLD_RATIO) {
            const fadeProgress = (progress - HOLD_RATIO) / (1 - HOLD_RATIO);
            const eased = 1 - Math.pow(1 - fadeProgress, 3);
            alpha = cell.maxAlpha * (1 - eased);
            scale = 1 - 0.35 * eased;
          }

          if (alpha <= 0.005) {
            activeCells.delete(key);
            return;
          }

          const drawSize = baseSize * scale;
          const cellCenterX = cell.col * CELL_SIZE + CELL_SIZE / 2;
          const cellCenterY = cell.row * CELL_SIZE + CELL_SIZE / 2;
          const x = cellCenterX - drawSize / 2;
          const y = cellCenterY - drawSize / 2;

          ctx.globalAlpha = alpha;
          ctx.fillStyle = palette[cell.shadeIndex % palette.length];
          drawRoundedRect(ctx, x, y, drawSize, drawSize, CELL_RADIUS * scale);
        });

        ctx.globalAlpha = 1;
      }

      if (activeCells.size > 0 && !reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        rafId = null;
      }
    };

    const ensureRunning = () => {
      if (rafId === null && !reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const spawnCell = (
      col: number,
      row: number,
      isNeighbor: boolean,
      now: number,
      options?: { duration?: number; maxAlpha?: number }
    ) => {
      if (
        col < 0 ||
        row < 0 ||
        col * CELL_SIZE >= width ||
        row * CELL_SIZE >= height
      ) {
        return;
      }

      const paletteLength = isDark ? DARK_PALETTE.length : LIGHT_PALETTE.length;
      const shadeIndex = isNeighbor
        ? Math.floor(Math.random() * Math.max(2, paletteLength - 2))
        : Math.floor(Math.random() * paletteLength);
      const duration =
        options?.duration ??
        (isNeighbor ? 740 + Math.random() * 60 : 840 + Math.random() * 60);
      const maxAlpha = options?.maxAlpha ?? (isNeighbor ? 0.38 : 0.68);

      activeCells.set(`${col},${row}`, {
        col,
        row,
        createdAt: now,
        duration,
        shadeIndex,
        maxAlpha,
      });
    };

    const clearAmbientTimer = () => {
      if (ambientTimer !== null) {
        window.clearTimeout(ambientTimer);
        ambientTimer = null;
      }
    };

    const scheduleAmbientRipple = () => {
      clearAmbientTimer();
      if (!isCoarse || reducedMotion || !isVisible || document.hidden) return;

      const delay = 900 + Math.random() * 300;
      ambientTimer = window.setTimeout(() => {
        ambientTimer = null;
        if (!isCoarse || reducedMotion || !isVisible || document.hidden) return;

        const cols = Math.floor(width / CELL_SIZE);
        const rows = Math.floor(height / CELL_SIZE);
        if (cols > 0 && rows > 0) {
          const count = Math.random() < 0.5 ? 1 : 2;
          const now = performance.now();

          for (let i = 0; i < count; i++) {
            const col = Math.floor(Math.random() * cols);
            const row = Math.floor(Math.random() * rows);
            spawnCell(col, row, false, now, {
              maxAlpha: 0.28 + Math.random() * 0.1,
              duration: 1050 + Math.random() * 250,
            });
          }

          ensureRunning();
        }

        scheduleAmbientRipple();
      }, delay);
    };

    const syncAmbientRipple = () => {
      if (isCoarse && !reducedMotion && isVisible && !document.hidden) {
        if (ambientTimer === null) {
          scheduleAmbientRipple();
        }
      } else {
        clearAmbientTimer();
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (reducedMotion || (e.pointerType !== 'touch' && !isCoarse)) return;

      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x >= rect.width || y >= rect.height) return;

      const col = Math.floor(x / CELL_SIZE);
      const row = Math.floor(y / CELL_SIZE);
      const now = performance.now();

      spawnCell(col, row, false, now, {
        maxAlpha: 0.62,
        duration: 820,
      });

      const neighborPool = [...NEIGHBOR_OFFSETS];
      for (let i = neighborPool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [neighborPool[i], neighborPool[j]] = [neighborPool[j], neighborPool[i]];
      }

      const neighborCount = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < neighborCount; i++) {
        const [ox, oy] = neighborPool[i];
        spawnCell(col + ox, row + oy, true, now, {
          maxAlpha: 0.4,
          duration: 740 + Math.random() * 100,
        });
      }

      ensureRunning();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion || e.pointerType === 'touch') return;

      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x >= rect.width || y >= rect.height) return;

      const col = Math.floor(x / CELL_SIZE);
      const row = Math.floor(y / CELL_SIZE);

      if (lastCell && lastCell.col === col && lastCell.row === row) return;

      const now = performance.now();

      if (lastCell) {
        const dc = col - lastCell.col;
        const dr = row - lastCell.row;
        const rawSteps = Math.max(Math.abs(dc), Math.abs(dr));
        const steps = Math.min(rawSteps, MAX_INTERPOLATION_STEPS);

        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          const stepCol = Math.round(lastCell.col + dc * t);
          const stepRow = Math.round(lastCell.row + dr * t);
          spawnCell(stepCol, stepRow, false, now);
        }
      } else {
        spawnCell(col, row, false, now);
      }

      if (Math.random() < 0.45) {
        const [ox, oy] =
          NEIGHBOR_OFFSETS[Math.floor(Math.random() * NEIGHBOR_OFFSETS.length)];
        spawnCell(col + ox, row + oy, true, now);
      }

      lastCell = { col, row };
      ensureRunning();
    };

    const handlePointerLeave = () => {
      lastCell = null;
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (rafId === null) {
        renderFrame(performance.now());
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        clearAmbientTimer();
        activeCells.clear();
        lastCell = null;
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        renderFrame(performance.now());
      } else {
        syncAmbientRipple();
      }
    };

    const handleCoarseChange = (e: MediaQueryListEvent) => {
      isCoarse = e.matches;
      syncAmbientRipple();
    };

    const handleVisibilityChange = () => {
      syncAmbientRipple();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(parent);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          isVisible = entry.isIntersecting;
          syncAmbientRipple();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(parent);

    const themeObserver = new MutationObserver(() => {
      const nextIsDark = document.documentElement.classList.contains('dark');
      if (nextIsDark !== isDark) {
        isDark = nextIsDark;
        if (rafId === null) {
          renderFrame(performance.now());
        }
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    parent.addEventListener('pointerdown', handlePointerDown, { passive: true });
    parent.addEventListener('pointermove', handlePointerMove, { passive: true });
    parent.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);
    coarseQuery.addEventListener('change', handleCoarseChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    resize();
    syncAmbientRipple();

    return () => {
      clearAmbientTimer();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      parent.removeEventListener('pointerdown', handlePointerDown);
      parent.removeEventListener('pointermove', handlePointerMove);
      parent.removeEventListener('pointerleave', handlePointerLeave);
      motionQuery.removeEventListener('change', handleMotionChange);
      coarseQuery.removeEventListener('change', handleCoarseChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      activeCells.clear();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
