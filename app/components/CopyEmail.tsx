"use client";

import { useEffect, useState } from "react";

/** Copies the email to the clipboard, shows a brief "Copied" confirmation. */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard blocked — mailto remains the primary path.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="surface surface-interactive inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-[var(--fg)] hover:border-[var(--fg)]"
      aria-live="polite"
    >
      {copied ? "Copied ✓" : `Copy ${email}`}
    </button>
  );
}
