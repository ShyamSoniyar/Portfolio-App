/**
 * Editorial monochrome backdrop:
 * subtle top spotlight + crisp 1px architectural grid + edge vignette.
 * Pure CSS — zero canvas or heavy filter animations.
 */
export default function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 85% 50% at 50% -10%, var(--bg-glow) 0%, var(--bg) 60%)",
      }}
    >
      <div className="grid-fade absolute inset-0" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 50%, transparent 45%, var(--vignette) 100%)",
        }}
      />
    </div>
  );
}
