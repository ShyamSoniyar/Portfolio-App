"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts up a numeric string (e.g. "2025", "599", "~150k") once when visible.
 * Respects `prefers-reduced-motion: reduce`.
 */
export default function CountUp({
  value,
  duration = 700,
}: {
  value: string;
  duration?: number;
}) {
  const match = value.match(/^([^\d]*)(\d+)(.*)$/);
  const prefix = match?.[1] ?? "";
  const target = match ? parseInt(match[2], 10) : null;
  const suffix = match?.[3] ?? "";

  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<string>(value);
  const started = useRef(false);

  useEffect(() => {
    if (target === null) return;
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started.current) return;
        started.current = true;
        io.disconnect();

        let start = 0;
        const startVal = target > 1000 ? Math.floor(target * 0.92) : 0;
        const step = (t: number) => {
          if (!start) start = t;
          const p = Math.min(1, (t - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          const current = Math.round(startVal + (target - startVal) * eased);
          setDisplay(`${prefix}${current}${suffix}`);
          if (p < 1) {
            raf = requestAnimationFrame(step);
          } else {
            setDisplay(value);
          }
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.3 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, prefix, target, suffix, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}
