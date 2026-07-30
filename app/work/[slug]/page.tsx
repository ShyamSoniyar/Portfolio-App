import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "../../lib/data";
import Background from "../../components/Background";
import Dock from "../../components/Dock";
import Reveal from "../../components/Reveal";
import TiltCard from "../../components/TiltCard";
import ProjectCover from "../../components/ProjectCover";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.blurb,
    openGraph: { title: project.title, description: project.blurb },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <Background />
      <Dock />
      <main className="relative mx-auto w-full max-w-5xl px-6 pt-28 pb-24">
        <Reveal>
          <Link href="/#work" className="chip mb-8 transition-colors hover:text-[var(--fg)]">
            ← All work
          </Link>
        </Reveal>

        <Reveal delay={60}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm text-[var(--accent)]">
              {project.year}
            </span>
            <span className="h-1 w-1 rounded-full bg-[var(--hairline-strong)]" />
            <span className="text-sm text-[var(--muted)]">{project.kind}</span>
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
            <span className="text-gradient">{project.title}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            {project.overview}
          </p>
        </Reveal>

        {(project.liveUrl || project.repoUrl) && (
          <Reveal delay={120}>
            <div className="mt-9 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glow-ring cta inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03]"
                >
                  View live ↗
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[var(--fg)] transition-transform hover:scale-[1.03]"
                >
                  Source code
                </a>
              )}
            </div>
          </Reveal>
        )}

        {/* Hero cover */}
        <Reveal delay={180}>
          <TiltCard accent={project.accent} className="mt-14 p-3" max={4}>
            <ProjectCover
              variant={project.cover}
              accent={project.accent}
              className="h-64 w-full sm:h-96"
            />
          </TiltCard>
        </Reveal>

        {/* Meta strip */}
        <Reveal delay={80}>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <MetaCard label="Role" value={project.role} />
            <MetaCard label="Timeline" value={project.year} />
          </dl>
        </Reveal>

        {/* What it does / what was built */}
        <Reveal>
          <TiltCard className="mt-6 p-7 sm:p-9" max={4} accent={project.accent}>
            <h2 className="mb-5 text-sm font-semibold uppercase tracking-widest text-[var(--faint)]">
              Highlights
            </h2>
            <ul className="space-y-3.5">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 leading-7 text-[var(--fg)]/90">
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: project.accent }}
                  />
                  {h}
                </li>
              ))}
            </ul>
          </TiltCard>
        </Reveal>

        {/* Counted scale figures (team products only) */}
        {project.scale && (
          <Reveal>
            <div className="mt-6">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--faint)]">
                Platform at a glance
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {project.scale.map((s) => (
                  <div
                    key={s.label}
                    className="glass lift rounded-[var(--radius)] p-6 text-center"
                  >
                    <div
                      className="text-3xl font-semibold"
                      style={{ color: project.accent }}
                    >
                      {s.value}
                    </div>
                    <div className="mt-1 text-sm text-[var(--muted)]">{s.label}</div>
                  </div>
                ))}
              </div>
              {project.teamNote && (
                <p className="mt-4 text-sm leading-6 text-[var(--faint)]">
                  {project.teamNote}
                </p>
              )}
            </div>
          </Reveal>
        )}

        {/* Stack */}
        <Reveal>
          <div className="mt-14">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--faint)]">
              Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Next project */}
        <Reveal>
          <Link href={`/work/${next.slug}`} className="mt-20 block">
            <TiltCard accent={next.accent} className="p-7" max={4}>
              <div className="flex items-center justify-between gap-6">
                <div>
                  <div className="text-sm text-[var(--faint)]">Next project</div>
                  <div className="mt-1 text-2xl font-semibold text-[var(--fg)]">
                    {next.title}
                  </div>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--hairline-strong)] text-[var(--fg)]">
                  →
                </span>
              </div>
            </TiltCard>
          </Link>
        </Reveal>
      </main>
    </>
  );
}

function MetaCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass rounded-[var(--radius)] p-5">
      <dt className="text-xs uppercase tracking-widest text-[var(--faint)]">
        {label}
      </dt>
      <dd className="mt-1.5 font-medium text-[var(--fg)]">{value}</dd>
    </div>
  );
}
