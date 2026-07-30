"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { profile } from "../lib/data";

/**
 * Resume viewer modal wrapped in an animated flame border — a fire aura,
 * flame tongues licking up the edges, and rising sparks. Shows the PDF in an
 * iframe with Download / Open-in-tab fallbacks (iOS Safari won't render PDF in
 * an iframe). Escape or backdrop click closes; scroll is locked while open.
 */
export default function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [visible, setVisible] = useState(false); // drives enter/leave transition
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Flip to the "in" state next frame so the enter transition plays.
    const raf = requestAnimationFrame(() => setVisible(true));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const focusT = setTimeout(() => closeRef.current?.focus(), 60);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(focusT);
      window.removeEventListener("keydown", onKey);
      window.setTimeout(() => setVisible(false), 0);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  // 7 flame tongues spread across the width
  const tongues = Array.from({ length: 7 }, (_, i) => i);

  return createPortal(
    <div
      className={`resume-overlay ${visible ? "in" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={`Résumé — ${profile.name}`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="resume-shell">
        {/* Flame layers */}
        <div className="resume-aura" aria-hidden />
        <div className="resume-flames" aria-hidden>
          {tongues.map((i) => (
            <span
              key={i}
              className="flame-tongue"
              style={{
                left: `${6 + i * 14}%`,
                animationDelay: `${(i % 4) * 0.22}s`,
                animationDuration: `${1.4 + (i % 3) * 0.25}s`,
              }}
            />
          ))}
          {/* rising sparks */}
          {tongues.map((i) => (
            <span
              key={`s-${i}`}
              className="intro-spark"
              style={
                {
                  left: `${10 + i * 12}%`,
                  top: "auto",
                  bottom: "0",
                  animationDelay: `${i * 0.3}s`,
                  ["--sx" as string]: `${-50 + (i - 3) * 10}%`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Panel */}
        <div className="resume-panel glass glass-strong">
          <header className="flex items-center justify-between gap-3 border-b border-[var(--hairline)] px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2.5">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: "var(--accent)", boxShadow: "0 0 12px var(--accent)" }}
              />
              <span className="text-sm font-semibold text-[var(--fg)]">
                Résumé — {profile.name}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden rounded-full px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--fg)] sm:inline-block"
              >
                Open in tab ↗
              </a>
              <a
                href={profile.resumeUrl}
                download
                className="cta rounded-full px-3.5 py-1.5 text-xs font-semibold"
              >
                Download
              </a>
              <button
                ref={closeRef}
                onClick={onClose}
                aria-label="Close résumé"
                className="grid h-8 w-8 place-items-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--fg)]"
              >
                ✕
              </button>
            </div>
          </header>

          <iframe
            className="resume-frame"
            src={`${profile.resumeUrl}#view=FitH`}
            title={`Résumé of ${profile.name}`}
          />

          {/* Mobile fallback — iframe PDF is unreliable on phones */}
          <div className="flex items-center justify-center gap-3 border-t border-[var(--hairline)] px-4 py-3 text-sm text-[var(--muted)] sm:hidden">
            Can&apos;t see it?
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[var(--accent)]"
            >
              Open the PDF ↗
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
