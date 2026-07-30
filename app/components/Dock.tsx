"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, profile } from "../lib/data";
import ThemeToggle from "./ThemeToggle";

/**
 * Floating liquid-glass dock.
 * - Desktop: full pill with scroll-spy highlight.
 * - Mobile: compact bar + expanding glass sheet (avoids overflow on small screens).
 */
export default function Dock() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";

  useEffect(() => {
    if (!onHome) return;
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter(Boolean) as HTMLElement[];

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [onHome]);

  // Close the mobile sheet on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center px-4">
      <nav className="glass glass-strong pointer-events-auto flex items-center gap-1 rounded-full px-2 py-2 sm:gap-2 sm:px-3">
        <Link
          href="/"
          className="select-none px-3 text-sm font-semibold tracking-tight text-[var(--fg)]"
        >
          {profile.name.split(" ")[0]}
          <span className="text-[var(--accent)]">.</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <a
              key={n.id}
              href={href(n.id)}
              className={`relative rounded-full px-3 py-1.5 text-sm transition-colors ${
                onHome && active === n.id
                  ? "text-[var(--fg)]"
                  : "text-[var(--muted)] hover:text-[var(--fg)]"
              }`}
            >
              {onHome && active === n.id && (
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 rounded-full"
                  style={{
                    background: "var(--pill)",
                    boxShadow:
                      "inset 0 1px 0 var(--glass-inset), var(--pill-shadow)",
                  }}
                />
              )}
              {n.label}
            </a>
          ))}
        </div>

        <span className="mx-1 hidden h-5 w-px bg-[var(--hairline-strong)] md:block" />
        <ThemeToggle />

        {/* Mobile trigger */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="grid h-9 w-9 place-items-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--hairline)] hover:text-[var(--fg)] md:hidden"
        >
          <span className="relative block h-3 w-4">
            <span
              className="absolute left-0 block h-0.5 w-4 rounded bg-current transition-transform duration-300"
              style={{ top: open ? "5px" : "0", transform: open ? "rotate(45deg)" : "none" }}
            />
            <span
              className="absolute left-0 top-[5px] block h-0.5 w-4 rounded bg-current transition-opacity duration-200"
              style={{ opacity: open ? 0 : 1 }}
            />
            <span
              className="absolute left-0 block h-0.5 w-4 rounded bg-current transition-transform duration-300"
              style={{ top: open ? "5px" : "10px", transform: open ? "rotate(-45deg)" : "none" }}
            />
          </span>
        </button>
      </nav>

      {/* Mobile sheet */}
      <div
        className={`glass glass-strong pointer-events-auto mt-2 w-full max-w-sm origin-top overflow-hidden rounded-3xl transition-all duration-300 md:hidden ${
          open
            ? "scale-100 opacity-100"
            : "pointer-events-none -translate-y-2 scale-95 opacity-0"
        }`}
        style={{ visibility: open ? "visible" : "hidden" }}
      >
        <div className="grid grid-cols-2 gap-1 p-3">
          {nav.map((n) => (
            <a
              key={n.id}
              href={href(n.id)}
              onClick={() => setOpen(false)}
              className={`rounded-2xl px-4 py-3 text-sm transition-colors ${
                onHome && active === n.id
                  ? "bg-[var(--hairline)] text-[var(--fg)]"
                  : "text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--fg)]"
              }`}
            >
              {n.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
