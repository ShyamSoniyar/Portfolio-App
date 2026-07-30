import Link from "next/link";
import { projects } from "../lib/data";
import Section from "./Section";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import ProjectCover from "./ProjectCover";

export default function Projects() {
  return (
    <Section id="work" index="03" title="Selected Work">
      <div className="grid auto-rows-fr gap-6 sm:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal
            key={p.slug}
            delay={i * 90}
            className={p.featured ? "sm:col-span-2" : ""}
          >
            <TiltCard
              glow={p.featured}
              accent={p.accent}
              max={p.featured ? 6 : 9}
              className="h-full p-0"
            >
              <Link
                href={`/work/${p.slug}`}
                className={`flex h-full flex-col gap-6 p-6 sm:p-7 ${
                  p.featured ? "sm:flex-row sm:items-center" : ""
                }`}
              >
                <ProjectCover
                  variant={p.cover}
                  accent={p.accent}
                  className={
                    p.featured
                      ? "h-44 w-full shrink-0 sm:h-56 sm:w-[46%]"
                      : "h-40 w-full"
                  }
                />

                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className="text-xs font-medium uppercase tracking-widest"
                        style={{ color: p.accent }}
                      >
                        {p.kind}
                      </span>
                      <h3 className="mt-1.5 text-xl font-semibold text-[var(--fg)] sm:text-2xl">
                        {p.title}
                      </h3>
                    </div>
                    <span
                      aria-hidden
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[var(--hairline-strong)] text-[var(--fg)]/80 transition-all group-hover:border-[var(--accent)]"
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
