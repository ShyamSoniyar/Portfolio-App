"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { projects, skillGroups } from "../lib/data";

/**
 * Interactive Monochrome Skill Orbital System.
 * - Desktop: 2x2 orbital clusters reading `--fg-rgb` dynamically; pauses off-screen.
 * - Mobile: clean stacked monochrome cards.
 * - Interactive: clicking any skill reveals matching projects below as clickable links.
 */

type Node = {
  id: string;
  kind: "hub" | "item";
  group: number;
  label: string;
};

const SKILL_ALIASES: Record<string, string[]> = {
  "Redux / Zustand": ["redux", "zustand"],
  "Express.js": ["express"],
  "Git & GitHub": ["git", "github"],
  "Tailwind CSS": ["tailwind"],
  "Next.js": ["next.js", "next"],
  "MongoDB": ["mongodb", "mongoose"],
  "AWS": ["aws"],
};

function matchProjectsForSkill(skill: string) {
  const needles = SKILL_ALIASES[skill] ?? [skill.toLowerCase()];
  return projects.filter((p) => {
    const haystack = [...p.tags, ...p.stack, p.blurb].join(" ").toLowerCase();
    return needles.some((n) => haystack.includes(n));
  });
}

export default function SkillConstellation() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodeEls = useRef<(HTMLButtonElement | null)[]>([]);
  const [ready, setReady] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const hotGroup = useRef<number>(-1);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const on = () => setMobile(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const nodes = useMemo<Node[]>(() => {
    const out: Node[] = [];
    skillGroups.forEach((g, gi) => {
      out.push({ id: `hub-${gi}`, kind: "hub", group: gi, label: g.title });
      g.items.forEach((label, k) =>
        out.push({ id: `item-${gi}-${k}`, kind: "item", group: gi, label })
      );
    });
    return out;
  }, []);

  const hubOf = useMemo(() => {
    const m: number[] = [];
    nodes.forEach((n, i) => {
      if (n.kind === "hub") m[n.group] = i;
    });
    return m;
  }, [nodes]);

  useEffect(() => {
    if (mobile) return;
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const G = skillGroups.length;

    let fgRgb = "255, 255, 255";
    const readInk = () => {
      fgRgb =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--fg-rgb")
          .trim() || "255, 255, 255";
    };
    readInk();

    const px = new Float64Array(nodes.length);
    const py = new Float64Array(nodes.length);
    const halfW = new Float64Array(nodes.length);
    const halfH = new Float64Array(nodes.length);
    const hubX = new Float64Array(G);
    const hubY = new Float64Array(G);
    const rx = new Float64Array(G);
    const ry = new Float64Array(G);
    const rot = new Float64Array(G);
    const dir = skillGroups.map((_, i) => (i % 2 === 0 ? 1 : -1));

    let W = 0;
    let H = 0;
    let inited = false;
    let inView = true;

    const nodeIndex = (id: string) => nodes.findIndex((n) => n.id === id);

    const measure = () => {
      const rect = wrap.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes.forEach((_, i) => {
        const el = nodeEls.current[i];
        if (el) {
          halfW[i] = el.offsetWidth / 2;
          halfH[i] = el.offsetHeight / 2;
        }
      });

      const cols = 2;
      const rows = Math.ceil(G / cols);
      const cellW = W / cols;
      const cellH = H / rows;

      skillGroups.forEach((g, gi) => {
        const col = gi % cols;
        const row = Math.floor(gi / cols);
        hubX[gi] = (col + 0.5) * cellW;
        hubY[gi] = (row + 0.5) * cellH;

        const hub = hubOf[gi];
        let maxPW = 40;
        let maxPH = 24;
        g.items.forEach((_, k) => {
          const ii = nodeIndex(`item-${gi}-${k}`);
          if (ii >= 0) {
            maxPW = Math.max(maxPW, halfW[ii]);
            maxPH = Math.max(maxPH, halfH[ii]);
          }
        });

        const minRx = halfW[hub] + maxPW + 14;
        const maxRx = Math.max(40, cellW / 2 - maxPW - 10);
        rx[gi] = Math.min(maxRx, Math.max(cellW * 0.32, minRx));

        const minRy = halfH[hub] + maxPH + 12;
        const maxRy = Math.max(30, cellH / 2 - maxPH - 8);
        ry[gi] = Math.min(maxRy, Math.max(cellH * 0.32, minRy));
      });

      if (!inited) {
        inited = true;
        setReady(true);
      }
    };

    const compute = () => {
      skillGroups.forEach((g, gi) => {
        const hi = hubOf[gi];
        px[hi] = hubX[gi];
        py[hi] = hubY[gi];
        const n = g.items.length;
        g.items.forEach((_, k) => {
          const ii = nodeIndex(`item-${gi}-${k}`);
          const base = -Math.PI / 2 + (k / n) * Math.PI * 2;
          const ang = base + rot[gi] * dir[gi];
          px[ii] = hubX[gi] + Math.cos(ang) * rx[gi];
          py[ii] = hubY[gi] + Math.sin(ang) * ry[gi];
        });
      });
    };

    const apply = () => {
      for (let i = 0; i < nodes.length; i++) {
        const el = nodeEls.current[i];
        if (!el) continue;
        const pop = el.classList.contains("hot") ? " scale(1.1)" : "";
        el.style.transform = `translate(-50%,-50%) translate(${px[i].toFixed(
          1
        )}px, ${py[i].toFixed(1)}px)${pop}`;
      }
    };

    let dash = 0;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (let gi = 0; gi < G; gi++) {
        const g = skillGroups[gi];
        const hi = hubOf[gi];
        const hot = hotGroup.current === gi;
        ctx.strokeStyle = `rgba(${fgRgb}, ${hot ? 0.85 : 0.24})`;
        ctx.lineWidth = hot ? 1.8 : 1;
        ctx.setLineDash([2, 6]);
        ctx.lineDashOffset = -dash;
        g.items.forEach((_, k) => {
          const ii = nodeIndex(`item-${gi}-${k}`);
          ctx.beginPath();
          ctx.moveTo(px[hi], py[hi]);
          ctx.lineTo(px[ii], py[ii]);
          ctx.stroke();
        });
      }
      ctx.setLineDash([]);
      ctx.lineDashOffset = 0;
    };

    const themeObserver = new MutationObserver(() => {
      readInk();
      draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const ro = new ResizeObserver(() => {
      measure();
      compute();
      apply();
      draw();
    });
    ro.observe(wrap);

    requestAnimationFrame(() => {
      measure();
      compute();
      apply();
      draw();
    });

    if (reduce) {
      return () => {
        ro.disconnect();
        themeObserver.disconnect();
      };
    }

    let raf = 0;
    const SPEED = 0.0045;
    const step = () => {
      if (!inView) {
        raf = 0;
        return;
      }
      for (let gi = 0; gi < G; gi++) {
        if (hotGroup.current !== gi) rot[gi] += SPEED;
      }
      dash = (dash + 0.5) % 1000;
      compute();
      apply();
      draw();
      raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView && !raf) {
          raf = requestAnimationFrame(step);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
    };
  }, [nodes, hubOf, mobile]);

  const matchedProjects = useMemo(
    () => (selectedSkill ? matchProjectsForSkill(selectedSkill) : []),
    [selectedSkill]
  );

  const toggleSkill = (label: string) => {
    setSelectedSkill((prev) => (prev === label ? null : label));
  };

  return (
    <div>
      {mobile ? (
        <div className="grid gap-4">
          {skillGroups.map((g, i) => (
            <div key={g.title} className="surface rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[var(--fg)]" />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--fg)]">
                    {g.title}
                  </h3>
                </div>
                <span className="font-mono text-xs text-[var(--faint)]">
                  0{i + 1}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => {
                  const active = selectedSkill === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => toggleSkill(s)}
                      aria-pressed={active}
                      className={`chip cursor-pointer ${
                        active
                          ? "border-[var(--cta-bg)] bg-[var(--cta-bg)] text-[var(--cta-fg)]"
                          : "text-[var(--fg)] hover:border-[var(--fg)]"
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          ref={wrapRef}
          className={`constellation h-[600px] lg:h-[640px] ${ready ? "ready" : ""}`}
          aria-label="Interactive skills map"
        >
          <canvas ref={canvasRef} aria-hidden />
          {nodes.map((n, i) => {
            const active = selectedSkill === n.label;
            return (
              <button
                key={n.id}
                type="button"
                ref={(el) => {
                  nodeEls.current[i] = el;
                }}
                onClick={() => {
                  if (n.kind === "item") toggleSkill(n.label);
                }}
                aria-pressed={n.kind === "item" ? active : undefined}
                className={`sk-node ${n.kind === "hub" ? "sk-hub" : "sk-item cursor-pointer"} ${
                  active ? "hot" : ""
                }`}
                onPointerEnter={(e) => {
                  hotGroup.current = n.group;
                  e.currentTarget.classList.add("hot");
                }}
                onPointerLeave={(e) => {
                  hotGroup.current = -1;
                  if (!active) e.currentTarget.classList.remove("hot");
                }}
              >
                {n.kind === "hub" && <span className="sk-dot" aria-hidden />}
                {n.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Interactive skill-to-project cross-filter bar */}
      {selectedSkill && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--hairline)] bg-[var(--bg)] px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--faint)]">
              {selectedSkill} →
            </span>
            {matchedProjects.length > 0 ? (
              matchedProjects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/work/${p.slug}`}
                  className="chip border-[var(--hairline-strong)] text-[var(--fg)] hover:border-[var(--cta-bg)] hover:bg-[var(--cta-bg)] hover:text-[var(--cta-fg)]"
                >
                  {p.title} ↗
                </Link>
              ))
            ) : (
              <span className="font-mono text-xs text-[var(--muted)]">
                Core engineering toolkit
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setSelectedSkill(null)}
            aria-label="Clear selected skill"
            className="font-mono text-xs text-[var(--faint)] hover:text-[var(--fg)]"
          >
            Clear ×
          </button>
        </div>
      )}
    </div>
  );
}
