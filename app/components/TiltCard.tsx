"use client";

import { useEffect, useRef } from "react";

/**
 * Liquid-glass card with spatial 3D tilt.
 * - Pointer drives rotateX/rotateY (parallax depth).
 * - Pointer position also feeds the glass refraction sheen (--mx/--my).
 * - Tilt is disabled on touch/coarse pointers so scroll-dragging over a card
 *   doesn't wobble it — mobile just gets the flat glass card.
 */
export default function TiltCard({
  children,
  className = "",
  glow = false,
  accent,
  max = 8,
}: {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  accent?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const fine = useRef(false);

  useEffect(() => {
    fine.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }, []);

  const onMove = (e: React.PointerEvent) => {
    if (!fine.current) return; // no tilt on touch
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width; // 0..1
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * max * 2;
      const ry = (px - 0.5) * max * 2;
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
    });
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    el.style.transform = "perspective(900px) rotateX(0) rotateY(0)";
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`tilt glass ${glow ? "glow-ring" : ""} ${className}`}
      style={
        accent
          ? ({ "--card-accent": accent } as React.CSSProperties)
          : undefined
      }
    >
      {accent && (
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-10 opacity-40"
          style={{
            background: `radial-gradient(40% 40% at var(--mx,50%) var(--my,30%), ${accent}, transparent 70%)`,
          }}
        />
      )}
      <div className="tilt-layer relative">{children}</div>
    </div>
  );
}
