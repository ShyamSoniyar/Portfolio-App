"use client";

import { useEffect, useRef } from "react";
import Embers from "./Embers";

/**
 * Spatial background: aurora orbs + depth grid + rising fire embers.
 * Orbs parallax subtly toward the pointer to sell 3D depth.
 */
export default function Background() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1..1
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        el.style.setProperty("--px", String(x));
        el.style.setProperty("--py", String(y));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
    {/* Fire embers + base glow live in their own stacking layers (see globals) */}
    <div className="flame-base" aria-hidden />
    <Embers />
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={
        {
          background:
            "radial-gradient(ellipse 90% 60% at 50% -10%, var(--bg-glow) 0%, var(--bg) 55%)",
        } as React.CSSProperties
      }
    >
      {/* Depth grid */}
      <div className="grid-fade absolute inset-0" />

      {/* Aurora orbs — parallax via translate driven by --px/--py */}
      <div
        className="orb anim-a"
        style={{
          width: "46vw",
          height: "46vw",
          top: "-8vh",
          left: "-6vw",
          background:
            "radial-gradient(circle at 30% 30%, var(--orb-1), transparent 70%)",
          transform: "translate(calc(var(--px,0) * 22px), calc(var(--py,0) * 22px))",
        }}
      />
      <div
        className="orb anim-b"
        style={{
          width: "40vw",
          height: "40vw",
          top: "20vh",
          right: "-10vw",
          background:
            "radial-gradient(circle at 60% 40%, var(--orb-2), transparent 70%)",
          transform: "translate(calc(var(--px,0) * -30px), calc(var(--py,0) * 18px))",
        }}
      />
      <div
        className="orb anim-c"
        style={{
          width: "38vw",
          height: "38vw",
          bottom: "-12vh",
          left: "20vw",
          background:
            "radial-gradient(circle at 50% 50%, var(--orb-3), transparent 70%)",
          transform: "translate(calc(var(--px,0) * 26px), calc(var(--py,0) * -20px))",
          // Third orb sits back in the depth stack — keep it relative to the theme token.
          opacity: "calc(var(--orb-opacity) * 0.7)",
        }}
      />

      {/* Vignette to seat the glass */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 40%, var(--vignette) 100%)",
        }}
      />
    </div>
    </>
  );
}
