"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { skillGroups } from "../lib/data";

/**
 * Skill orbital system.
 *
 * Each category owns its own grid cell (2×2 on desktop, 1×N stacked on mobile)
 * so clusters can never collide. Inside a cell the hub sits centered and its
 * skills orbit on an ellipse sized to the cell — the ellipse is forced wider
 * than hub+pill so a skill never overlaps its hub, and kept inside the cell so
 * it never reaches a neighbour. Connectors carry a flowing dash. Hovering a hub
 * or skill freezes that cluster's orbit and lights its spokes.
 *
 * Deterministic — no physics jitter. Bubbles are real DOM; lines are canvas.
 * Static ring under reduced-motion.
 */

type Node = {
  id: string;
  kind: "hub" | "item";
  group: number;
  label: string;
  color: string;
};

export default function SkillConstellation() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodeEls = useRef<(HTMLDivElement | null)[]>([]);
  const [ready, setReady] = useState(false);
  const [mobile, setMobile] = useState(false);
  const hotGroup = useRef<number>(-1);

  // Orbits need width; on phones we serve a clean stacked layout instead.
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
      out.push({ id: `hub-${gi}`, kind: "hub", group: gi, label: g.title, color: g.accent });
      g.items.forEach((label, k) =>
        out.push({ id: `item-${gi}-${k}`, kind: "item", group: gi, label, color: g.accent })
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
    if (mobile) return; // stacked fallback rendered instead
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const G = skillGroups.length;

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

        // Radius wants to clear the hub (hubHalf + pillHalf) for breathing room,
        // but staying INSIDE the cell is the hard rule — a skill must never reach
        // a neighbouring cell. So maxR is a ceiling the result can't exceed.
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
        const pop = el.classList.contains("hot") ? " scale(1.14)" : "";
        el.style.transform = `translate(-50%,-50%) translate(${px[i].toFixed(
          1
        )}px, ${py[i].toFixed(1)}px)${pop}`;
      }
    };

    const hexA = (hex: string, a: number) => {
      let c = hex.replace("#", "");
      if (c.length === 3) c = c.split("").map((x) => x + x).join("");
      const nn = parseInt(c, 16);
      return `rgba(${(nn >> 16) & 255},${(nn >> 8) & 255},${nn & 255},${a})`;
    };

    let dash = 0;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (let gi = 0; gi < G; gi++) {
        const g = skillGroups[gi];
        const hi = hubOf[gi];
        const hot = hotGroup.current === gi;
        ctx.strokeStyle = hexA(g.accent, hot ? 0.75 : 0.3);
        ctx.lineWidth = hot ? 2.2 : 1.3;
        ctx.setLineDash([2, 8]);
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

    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    requestAnimationFrame(() => {
      measure();
      compute();
      apply();
      draw();
    });

    if (reduce) return () => ro.disconnect();

    let raf = 0;
    const SPEED = 0.005;
    const step = () => {
      for (let gi = 0; gi < G; gi++) {
        if (hotGroup.current !== gi) rot[gi] += SPEED;
      }
      dash = (dash + 0.6) % 1000;
      compute();
      apply();
      draw();
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [nodes, hubOf, mobile]);

  // ---- mobile: clean stacked cards, no orbit ----
  if (mobile) {
    return (
      <div className="grid gap-4">
        {skillGroups.map((g) => (
          <div key={g.title} className="glass rounded-2xl p-5">
            <div className="flex items-center gap-2.5">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: g.accent, boxShadow: `0 0 10px ${g.accent}` }}
              />
              <h3 className="text-sm font-semibold uppercase tracking-widest text-[var(--faint)]">
                {g.title}
              </h3>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li
                  key={s}
                  className="rounded-full border px-3 py-1.5 text-sm text-[var(--fg)]"
                  style={{
                    borderColor: `color-mix(in srgb, ${g.accent} 45%, transparent)`,
                    background: `color-mix(in srgb, ${g.accent} 10%, var(--glass-bg))`,
                  }}
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      className={`constellation h-[600px] lg:h-[640px] ${ready ? "ready" : ""}`}
      aria-label="Skills, grouped by category"
    >
      <canvas ref={canvasRef} aria-hidden />
      {nodes.map((n, i) => (
        <div
          key={n.id}
          ref={(el) => {
            nodeEls.current[i] = el;
          }}
          className={`sk-node ${n.kind === "hub" ? "sk-hub" : "sk-item"}`}
          style={{ "--node-accent": n.color } as React.CSSProperties}
          onPointerEnter={(e) => {
            hotGroup.current = n.group;
            e.currentTarget.classList.add("hot");
          }}
          onPointerLeave={(e) => {
            hotGroup.current = -1;
            e.currentTarget.classList.remove("hot");
          }}
        >
          {n.kind === "hub" && <span className="sk-dot" aria-hidden />}
          {n.label}
        </div>
      ))}
    </div>
  );
}
