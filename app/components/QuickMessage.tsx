"use client";

import { useState } from "react";

/**
 * Expandable monochrome quick-message composer.
 * Composes a structured mailto draft or copies it to clipboard so visitors
 * without a configured mail app still have a seamless path.
 */
export default function QuickMessage({ email }: { email: string }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [sender, setSender] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const buildText = () =>
    `From: ${name || "Visitor"}${sender ? ` (${sender})` : ""}\n\n${message}`;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio inquiry${name ? ` from ${name}` : ""}`
    );
    const body = encodeURIComponent(buildText());
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(buildText());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="font-mono text-xs uppercase tracking-widest text-[var(--faint)] underline decoration-[var(--hairline-strong)] underline-offset-4 transition-colors hover:text-[var(--fg)]"
      >
        {open ? "Hide quick message −" : "Or compose a quick message +"}
      </button>

      {open && (
        <form
          onSubmit={onSubmit}
          className="mx-auto mt-6 max-w-lg space-y-3 rounded-2xl border border-[var(--hairline)] bg-[var(--bg)] p-5 text-left"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--faint)]">
                Name
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-[var(--hairline)] bg-transparent px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--faint)] focus:border-[var(--fg)] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--faint)]">
                Email / Handle
              </span>
              <input
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                placeholder="you@domain.com"
                className="w-full rounded-xl border border-[var(--hairline)] bg-transparent px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--faint)] focus:border-[var(--fg)] focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--faint)]">
              Message
            </span>
            <textarea
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project or role..."
              className="w-full resize-none rounded-xl border border-[var(--hairline)] bg-transparent px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--faint)] focus:border-[var(--fg)] focus:outline-none"
            />
          </label>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={copyDraft}
              disabled={!message.trim()}
              className="rounded-full border border-[var(--hairline)] px-4 py-2 text-xs font-medium text-[var(--muted)] transition-colors hover:border-[var(--fg)] hover:text-[var(--fg)] disabled:opacity-40"
            >
              {copied ? "Draft copied ✓" : "Copy draft"}
            </button>
            <button
              type="submit"
              className="cta rounded-full px-5 py-2 text-xs font-semibold"
            >
              Open in mail →
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
