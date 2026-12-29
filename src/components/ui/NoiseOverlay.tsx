export function NoiseOverlay() {
  return (
    <>
      <div
        aria-hidden="true"
        className="ambient-mesh pointer-events-none fixed inset-0 -z-10"
      />
      <div
        aria-hidden="true"
        className="film-grain-overlay pointer-events-none fixed inset-0 z-[5] select-none opacity-[0.025] dark:opacity-[0.04]"
      />
    </>
  );
}
