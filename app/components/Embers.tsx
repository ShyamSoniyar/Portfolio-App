"use client";

import { useEffect, useRef } from "react";

/**
 * Canvas ember field — glowing particles rising and flickering like a fire's
 * sparks. Colors are read from the live CSS theme tokens (--ember-*), so it
 * recolors instantly when the light/dark toggle flips.
 *
 * Cheap: ~One rAF loop, particle count scales with viewport, additive glow via
 * a soft radial sprite. Fully disabled under prefers-reduced-motion.
 */
export default function Embers() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;

    // Pull ember colors from the theme; re-read when the theme attribute flips.
    let colors: string[] = [];
    const readColors = () => {
      const s = getComputedStyle(document.documentElement);
      colors = [
        s.getPropertyValue("--ember-1").trim() || "#ff9a3c",
        s.getPropertyValue("--ember-2").trim() || "#ff5a2c",
        s.getPropertyValue("--ember-3").trim() || "#ffd166",
      ];
    };
    readColors();
    const themeObserver = new MutationObserver(readColors);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    type Ember = {
      x: number;
      y: number;
      r: number;
      vy: number;
      drift: number;
      life: number;
      maxLife: number;
      hue: number;
      phase: number;
    };
    let embers: Ember[] = [];

    const spawn = (initial = false): Ember => {
      const maxLife = 220 + Math.random() * 260;
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : h + 20,
        r: 0.6 + Math.random() * 2.4,
        vy: 0.25 + Math.random() * 0.9, // rise speed (px/frame)
        drift: (Math.random() - 0.5) * 0.5,
        life: initial ? Math.random() * maxLife : 0,
        maxLife,
        hue: Math.floor(Math.random() * 3),
        phase: Math.random() * Math.PI * 2,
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
      // Density scales with area, capped so phones stay light.
      const count = Math.min(90, Math.round((w * h) / 26000));
      embers = Array.from({ length: count }, () => spawn(true));
    };
    resize();
    window.addEventListener("resize", resize);

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter"; // additive glow

      for (const e of embers) {
        e.life += 1;
        e.y -= e.vy;
        e.phase += 0.08;
        e.x += e.drift + Math.sin(e.phase) * 0.4; // flicker sideways

        if (e.life >= e.maxLife || e.y < -20) {
          Object.assign(e, spawn(false));
          continue;
        }

        // Fade in then out over the lifetime; extra flicker on alpha.
        const t = e.life / e.maxLife;
        const fade = Math.sin(t * Math.PI);
        const flicker = 0.75 + 0.25 * Math.sin(e.phase * 1.7);
        const alpha = Math.max(0, fade * flicker);
        const color = colors[e.hue] || "#ff7a2e";
        const r = e.r * (1 + fade * 0.6);

        const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, r * 4);
        g.addColorStop(0, hexA(color, 0.9 * alpha));
        g.addColorStop(0.4, hexA(color, 0.35 * alpha));
        g.addColorStop(1, hexA(color, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(e.x, e.y, r * 4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      themeObserver.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="ember-canvas" />;
}

/** #rrggbb (or shorthand) → rgba string with the given alpha. */
function hexA(hex: string, a: number) {
  let c = hex.replace("#", "");
  if (c.length === 3) c = c.split("").map((x) => x + x).join("");
  const n = parseInt(c, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r},${g},${b},${a})`;
}
