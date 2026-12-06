"use client";

import { useEffect, useState } from "react";
import { profile } from "../lib/data";

/**
 * Fast monochrome typographic reveal (<600ms total) — shown once per tab session.
 * Pure black & white, crisp progress hairline, no scroll-blocking marathon.
 */
const KEY = "intro-played";
const RUN_MS = 340;
const HOLD_MS = 70;
const FADE_MS = 180;

export default function Intro() {
  const [mounted, setMounted] = useState(true);
  const [out, setOut] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {
      // storage blocked — treat as unseen
    }
    if (seen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMounted(false);
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const markSeen = () => {
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* ignore */
      }
    };

    let raf = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];

    if (reduce) {
      setPct(100);
      timers.push(
        setTimeout(() => setOut(true), 160),
        setTimeout(() => {
          markSeen();
          setMounted(false);
        }, 160 + FADE_MS)
      );
    } else {
      let start = 0;
      const tick = (t: number) => {
        if (!start) start = t;
        const p = Math.min(1, (t - start) / RUN_MS);
        const eased = 1 - Math.pow(1 - p, 2);
        setPct(Math.round(eased * 100));
        if (p < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          timers.push(
            setTimeout(() => setOut(true), HOLD_MS),
            setTimeout(() => {
              markSeen();
              setMounted(false);
            }, HOLD_MS + FADE_MS)
          );
        }
      };
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (!mounted) return null;

  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <div className={`intro ${out ? "out" : ""}`} aria-hidden>
      <div className="relative z-10 flex flex-col items-center gap-6 px-6">
        <div className="grid h-12 w-12 place-items-center rounded-xl border border-[var(--hairline-strong)] bg-[var(--cta-bg)] font-mono text-sm font-semibold text-[var(--cta-fg)]">
          {initials}
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <div className="intro-name">{profile.name}</div>
          <div className="intro-sub font-mono">{profile.role}</div>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="intro-track">
            <div className="intro-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="flex w-[min(240px,64vw)] items-center justify-between font-mono">
            <span className="intro-pct uppercase tracking-widest">Loading</span>
            <span className="intro-pct">{String(pct).padStart(3, "0")}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
