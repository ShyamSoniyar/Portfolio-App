"use client";

import { useSyncExternalStore } from "react";

type Theme = "dark" | "light";

/**
 * The <html data-theme> attribute is the source of truth — it's set by the
 * inline script in layout.tsx before first paint. We subscribe to it rather
 * than mirroring it into state, so there's no setState-in-effect cascade and
 * no hydration mismatch.
 */
function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => mo.disconnect();
}

const getSnapshot = (): Theme =>
  (document.documentElement.dataset.theme as Theme | undefined) ?? "dark";

// Server render always assumes dark; the inline script corrects it pre-paint.
const getServerSnapshot = (): Theme => "dark";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked (private mode) — theme still applies this session.
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-[var(--muted)] transition-all hover:bg-[var(--hairline)] hover:text-[var(--fg)] ${className}`}
    >
      <span className="text-base leading-none">
        {theme === "dark" ? "☾" : "☀"}
      </span>
    </button>
  );
}
