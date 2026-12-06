"use client";

import { useState } from "react";
import Link from "next/link";
import { projects, type Project } from "../lib/data";
import Section from "./Section";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import ProjectCover from "./ProjectCover";

type Filter = "all" | Project["kind"];

const FILTERS: { id: Filter; label: string; count: number }[] = [
  { id: "all", label: "All", count: projects.length },
  {
    id: "Company project",
    label: "Production",
    count: projects.filter((p) => p.kind === "Company project").length,
  },
  {
    id: "Personal project",
    label: "Personal",
    count: projects.filter((p) => p.kind === "Personal project").length,
  },
];

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible =
    filter === "all" ? projects : projects.filter((p) => p.kind === filter);

  return (
    <Section id="work" index="03" title="Selected Work">
      <Reveal>
        <div className="-mt-4 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex rounded-full border border-[var(--hairline)] bg-[var(--surface-bg)] p-1"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? "bg-[var(--pill)] font-semibold text-[var(--pill-fg)]"
                      : "text-[var(--muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  <span>{f.label}</span>
                  <span className={active ? "opacity-75" : "text-[var(--faint)]"}>
                    {f.count}
                  </span>
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs text-[var(--faint)]">
            Click any card for architecture &amp; highlights
          </span>
        </div>
      </Reveal>

      <div className="grid auto-rows-fr gap-6 sm:grid-cols-2">
        {visible.map((p, i) => (
          <Reveal
            key={p.slug}
            delay={i * 60}
            className={p.featured ? "sm:col-span-2" : ""}
          >
            <TiltCard
              glow={p.featured}
              className={`h-full p-0 ${p.featured ? "corner-ticks" : ""}`}
            >
              <Link
                href={`/work/${p.slug}`}
                className={`group flex h-full flex-col gap-6 p-6 sm:p-7 ${
                  p.featured ? "sm:flex-row sm:items-center" : ""
                }`}
              >
                <ProjectCover
                  variant={p.cover}
                  className={
                    p.featured
                      ? "h-44 w-full shrink-0 sm:h-56 sm:w-[46%]"
                      : "h-40 w-full"
                  }
                />

                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--faint)]">
                        {p.kind} · {p.year}
                      </span>
                      <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[var(--fg)] sm:text-2xl">
                        {p.title}
                      </h3>
                    </div>
                    <span
                      aria-hidden
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[var(--hairline-strong)] text-[var(--fg)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[var(--cta-bg)] group-hover:bg-[var(--cta-bg)] group-hover:text-[var(--cta-fg)]"
                    >
                      ↗
                    </span>
                  </div>

                  <p className="mt-3 max-w-prose leading-7 text-[var(--muted)]">
                    {p.blurb}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {p.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
