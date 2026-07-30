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
      // Clipboard blocked (insecure context / permissions) — no-op; the
      // mailto button remains the primary path.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-[var(--fg)] transition-transform hover:scale-[1.03]"
      aria-live="polite"
    >
      {copied ? "Copied ✓" : `Copy ${email}`}
    </button>
  );
}
