"use client";

import { useEffect, useRef } from "react";

/**
 * Full-viewport monochrome snowfall canvas.
 * - Reads `--fg-rgb` so flakes automatically invert between dark (white snow)
 *   and light (ink snow) modes.
 * - Pauses when the tab is hidden and disables under `prefers-reduced-motion`.
 * - Uses simple arc fills (no per-frame gradient allocations) to stay light on battery.
 */
export default function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;

    let fgRgb = "255, 255, 255";
    let isLight = false;
    const readTheme = () => {
      const root = document.documentElement;
      isLight = root.dataset.theme === "light";
      fgRgb =
        getComputedStyle(root).getPropertyValue("--fg-rgb").trim() ||
        (isLight ? "0, 0, 0" : "255, 255, 255");
    };
    readTheme();

    const themeObserver = new MutationObserver(readTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    type Flake = {
      x: number;
      y: number;
      r: number;
      vy: number;
      vx: number;
      swayAmp: number;
      swayFreq: number;
      phase: number;
      alpha: number;
    };

    let flakes: Flake[] = [];

    const spawn = (initial = false): Flake => {
      const depth = Math.random(); // 0 (far) .. 1 (near)
      const r = 0.8 + depth * 2.0;
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : -10 - Math.random() * 20,
        r,
        vy: 0.45 + depth * 1.15,
        vx: (Math.random() - 0.5) * 0.25,
        swayAmp: 0.25 + depth * 0.45,
        swayFreq: 0.012 + Math.random() * 0.018,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.2 + depth * 0.55,
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(85, Math.max(28, Math.round((w * h) / 22000)));
      flakes = Array.from({ length: count }, () => spawn(true));
    };

    resize();
    window.addEventListener("resize", resize);

    const tick = () => {
      if (document.hidden) {
        raf = 0;
        return;
      }

      ctx.clearRect(0, 0, w, h);
      const alphaScale = isLight ? 0.55 : 0.85;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += f.swayFreq;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.phase) * f.swayAmp;

        if (f.y > h + 10) {
          flakes[i] = spawn(false);
          continue;
        }
        if (f.x < -10) f.x = w + 10;
        else if (f.x > w + 10) f.x = -10;

        ctx.fillStyle = `rgba(${fgRgb}, ${(f.alpha * alphaScale).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (!document.hidden && !raf) {
        raf = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}
