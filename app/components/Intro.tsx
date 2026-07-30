"use client";

import { useEffect, useState } from "react";
import { profile } from "../lib/data";

/**
 * Ignition preloader — shown once per tab session on first full page load.
 * A flame core kindles, the name rises, a fire progress bar fills to 100%,
 * then the whole overlay dissolves to reveal the site (~5.5s total).
 *
 * Scroll is locked while it's up. Under reduced-motion it holds a static
 * frame briefly and leaves. Placed in the root layout so internal (client)
 * navigation never replays it — only a genuine page load does.
 */

const KEY = "intro-played";
const RUN_MS = 4600; // fill duration
const HOLD_MS = 700; // linger at 100%
const FADE_MS = 900; // dissolve

const STATUS = ["kindling", "catching", "blazing", "ready"];

export default function Intro() {
  const [mounted, setMounted] = useState(true);
  const [out, setOut] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    // Only the first load of the session shows it.
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {
      // storage blocked — treat as unseen, still fine
    }
    if (seen) {
      // Intentional synchronous skip: already shown this session, don't play.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMounted(false);
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // lock scroll
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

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
        setTimeout(() => setOut(true), 1200),
        setTimeout(() => {
          markSeen();
          setMounted(false);
        }, 1200 + FADE_MS)
      );
    } else {
      let start = 0;
      const tick = (t: number) => {
        if (!start) start = t;
        const e = t - start;
        // ease-out fill
        const p = Math.min(1, e / RUN_MS);
        const eased = 1 - Math.pow(1 - p, 2.2);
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
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Restore scroll the moment we unmount (covers the happy path too).
  useEffect(() => {
    if (!mounted) document.body.style.overflow = "";
  }, [mounted]);

  if (!mounted) return null;

  const statusIdx = Math.min(STATUS.length - 1, Math.floor((pct / 100) * STATUS.length));

  return (
    <div className={`intro ${out ? "out" : ""}`} aria-hidden>
      <div className="intro-heat" />
      <div className="relative z-10 flex flex-col items-center gap-8 px-6">
        {/* Flame core with rising sparks */}
        <div className="intro-core">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="intro-spark"
              style={
                {
                  animationDelay: `${i * 0.28}s`,
                  ["--sx" as string]: `${-50 + (i - 2) * 16}%`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="intro-name">
            <span className="text-gradient">{profile.name}</span>
          </div>
          <div className="intro-sub">{profile.role}</div>
        </div>

        <div className="flex flex-col items-center gap-2.5">
          <div className="intro-track">
            <div className="intro-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="flex w-[min(280px,68vw)] items-center justify-between">
            <span className="intro-pct capitalize">{STATUS[statusIdx]}…</span>
            <span className="intro-pct">{pct}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
