export function NoiseOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 select-none bg-[radial-gradient(#a1a1aa_0.75px,transparent_0.75px)] opacity-[0.14] [background-size:20px_20px] dark:bg-[radial-gradient(#52525b_0.75px,transparent_0.75px)] dark:opacity-[0.12]"
    />
  );
}
