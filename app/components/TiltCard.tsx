/**
 * Editorial monochrome surface card.
 * Pure CSS hover border emphasis — zero pointer-move rAF overhead.
 */
export default function TiltCard({
  children,
  className = "",
  glow = false,
}: {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  accent?: string;
  max?: number;
}) {
  return (
    <div
      className={`surface surface-interactive ${
        glow ? "border-[var(--hairline-strong)]" : ""
      } ${className}`}
    >
      <div className="relative h-full">{children}</div>
    </div>
  );
}
