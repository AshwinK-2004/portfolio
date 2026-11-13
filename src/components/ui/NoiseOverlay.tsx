export function NoiseOverlay() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[999] opacity-[0.03] dark:opacity-[0.045] select-none"
    >
      <svg className="w-full h-full">
        <filter id="procedural-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.75"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#procedural-grain)" />
      </svg>
    </div>
  );
}
