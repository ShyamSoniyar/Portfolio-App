"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { nav, profile, projects } from "../lib/data";
import ResumeModal from "./ResumeModal";

type CmdItem = {
  id: string;
  group: "Sections" | "Projects" | "Actions";
  label: string;
  hint?: string;
  keywords?: string;
  run: () => void;
};

/**
 * Monochrome Command Palette (Cmd+K / Ctrl+K).
 * Lets visitors jump to sections, open project case studies, toggle theme,
 * copy email, or view the résumé directly from the keyboard.
 */
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [copied, setCopied] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  const close = () => {
    setOpen(false);
    setQuery("");
    setCursor(0);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => {
          if (v) {
            setQuery("");
            setCursor(0);
          }
          return !v;
        });
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKey);
    window.addEventListener("open-cmd", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-cmd", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 20);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const items = useMemo<CmdItem[]>(() => {
    const onHome = pathname === "/";
    const sectionItems: CmdItem[] = nav.map((n) => ({
      id: `sec-${n.id}`,
      group: "Sections",
      label: n.label,
      hint: `#${n.id}`,
      run: () => {
        close();
        if (onHome) {
          document.getElementById(n.id)?.scrollIntoView({ behavior: "smooth" });
        } else {
          router.push(`/#${n.id}`);
        }
      },
    }));

    const projectItems: CmdItem[] = projects.map((p) => ({
      id: `proj-${p.slug}`,
      group: "Projects",
      label: p.title,
      hint: p.kind,
      keywords: [...p.tags, ...p.stack].join(" "),
      run: () => {
        close();
        router.push(`/work/${p.slug}`);
      },
    }));

    const actionItems: CmdItem[] = [
      {
        id: "act-theme",
        group: "Actions",
        label: "Toggle Dark / Light theme",
        hint: "Polarity",
        run: () => {
          const cur = document.documentElement.dataset.theme === "light" ? "light" : "dark";
          const next = cur === "dark" ? "light" : "dark";
          document.documentElement.dataset.theme = next;
          try {
            localStorage.setItem("theme", next);
          } catch {
            /* ignore */
          }
          close();
        },
      },
      {
        id: "act-resume",
        group: "Actions",
        label: "Open Résumé",
        hint: "PDF",
        run: () => {
          close();
          setResumeOpen(true);
        },
      },
      {
        id: "act-copy-email",
        group: "Actions",
        label: copied ? `Copied ${profile.email} ✓` : `Copy email (${profile.email})`,
        hint: "Clipboard",
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => {
              setCopied(false);
              close();
            }, 650);
          } catch {
            close();
          }
        },
      },
    ];

    return [...projectItems, ...sectionItems, ...actionItems];
  }, [pathname, router, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.label.toLowerCase().includes(q) ||
        it.group.toLowerCase().includes(q) ||
        it.hint?.toLowerCase().includes(q) ||
        it.keywords?.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeCursor = Math.min(cursor, Math.max(0, filtered.length - 1));

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => (filtered.length ? (c + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) =>
        filtered.length ? (c - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[safeCursor]) {
      e.preventDefault();
      filtered[safeCursor].run();
    }
  };

  return (
    <>
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="cmd-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div className="cmd-panel">
              <div className="flex items-center gap-3 border-b border-[var(--hairline)] px-4 py-3.5">
                <span className="font-mono text-xs text-[var(--faint)]">⌘K</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setCursor(0);
                  }}
                  onKeyDown={onInputKeyDown}
                  placeholder="Jump to a project, section, or action…"
                  aria-label="Search commands"
                  className="w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--faint)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={close}
                  className="rounded-md border border-[var(--hairline)] px-2 py-0.5 font-mono text-[11px] text-[var(--faint)] hover:border-[var(--fg)] hover:text-[var(--fg)]"
                >
                  ESC
                </button>
              </div>

              <div className="max-h-[56vh] overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <div className="px-4 py-8 text-center font-mono text-xs text-[var(--faint)]">
                    No matching commands.
                  </div>
                ) : (
                  filtered.map((item, i) => {
                    const active = i === safeCursor;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setCursor(i)}
                        onClick={item.run}
                        className={`flex w-full items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                          active
                            ? "bg-[var(--pill)] text-[var(--pill-fg)]"
                            : "text-[var(--fg)] hover:bg-[var(--hover)]"
                        }`}
                      >
                        <span className="flex items-center gap-3 truncate">
                          <span
                            className={`font-mono text-[10px] uppercase tracking-wider ${
                              active ? "opacity-70" : "text-[var(--faint)]"
                            }`}
                          >
                            {item.group}
                          </span>
                          <span className="truncate font-medium">{item.label}</span>
                        </span>
                        {item.hint && (
                          <span
                            className={`shrink-0 font-mono text-xs ${
                              active ? "opacity-75" : "text-[var(--faint)]"
                            }`}
                          >
                            {item.hint}
                          </span>
                        )}
                      </button>
                    );
                  })
                )}
              </div>

              <div className="flex items-center justify-between border-t border-[var(--hairline)] px-4 py-2 font-mono text-[11px] text-[var(--faint)]">
                <span>↑↓ navigate · ↵ select</span>
                <span>{filtered.length} commands</span>
              </div>
            </div>
          </div>,
          document.body
        )}

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
