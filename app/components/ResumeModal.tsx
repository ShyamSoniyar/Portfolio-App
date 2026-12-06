"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { profile } from "../lib/data";

/**
 * Monochrome editorial résumé viewer modal.
 * Shows the PDF in an iframe with Download / Open-in-tab fallbacks.
 */
export default function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [visible, setVisible] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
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
        <div className="resume-panel">
          <header className="flex items-center justify-between gap-3 border-b border-[var(--hairline)] px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[var(--fg)]" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--fg)]">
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

          {/* Mobile fallback */}
          <div className="flex items-center justify-center gap-3 border-t border-[var(--hairline)] px-4 py-3 text-sm text-[var(--muted)] sm:hidden">
            Can&apos;t see it?
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[var(--fg)] underline underline-offset-4"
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
