export function NoiseOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 select-none bg-[radial-gradient(#a1a1aa_0.5px,transparent_0.5px)] opacity-[0.18] [background-size:16px_16px] dark:bg-[radial-gradient(#52525b_0.5px,transparent_0.5px)] dark:opacity-[0.16]"
    />
  );
}
