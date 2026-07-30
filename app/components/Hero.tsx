"use client";

import { profile } from "../lib/data";
import TiltCard from "./TiltCard";
import Reveal from "./Reveal";
import ResumeButton from "./ResumeButton";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-center gap-10 px-6 pt-28 pb-16 sm:gap-12 lg:flex-row lg:items-center"
    >
      {/* Left: copy */}
      <div className="flex-1">
        <Reveal>
          <span className="chip mb-6">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ background: "var(--accent-4)", boxShadow: "0 0 12px var(--accent-4)" }}
            />
            Available for work
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-gradient">{profile.name}</span>
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-4 text-xl font-medium text-[var(--fg)]/90 sm:text-2xl">
            {profile.role}
          </p>
        </Reveal>

        <Reveal delay={240}>
          <p className="mt-5 max-w-lg text-lg leading-8 text-[var(--muted)]">
            {profile.tagline}
          </p>
        </Reveal>

        <Reveal delay={320}>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="glow-ring inline-flex items-center gap-2 rounded-full cta px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03]"
            >
              Let&apos;s talk →
            </a>
            <ResumeButton className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[var(--fg)] transition-transform hover:scale-[1.03]" />
          </div>
        </Reveal>

        <Reveal delay={400}>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 sm:mt-12">
            {profile.stats.map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-semibold text-[var(--fg)] sm:text-3xl">
                  {s.value}
                </div>
                <div className="text-sm text-[var(--faint)]">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Right: floating spatial glass card */}
      <div className="flex-1 lg:max-w-md">
        <Reveal delay={200}>
          <TiltCard glow className="p-6 sm:p-8" max={10}>
            <div className="flex items-center gap-4">
              <div
                className="grid h-16 w-16 place-items-center rounded-2xl text-2xl font-bold text-white"
                style={{
                  background:
                    "linear-gradient(140deg, var(--accent), var(--accent-2))",
                  boxShadow: "0 8px 30px -6px var(--accent)",
                }}
              >
                {profile.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </div>
              <div>
                <div className="text-lg font-semibold text-[var(--fg)]">
                  {profile.name}
                </div>
                <div className="text-sm text-[var(--muted)]">
                  {profile.location}
                </div>
              </div>
            </div>

            <div className="my-6 h-px w-full bg-[var(--hairline)]" />

            <div className="space-y-3 font-mono text-sm">
              <Row k="focus" v="frontend · motion · 3d" />
              <Row k="stack" v="ts · react · next" />
              <Row k="status" v="open to projects" accent />
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="chip transition-colors hover:text-[var(--fg)]"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </TiltCard>
        </Reveal>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[var(--faint)] lg:flex">
        <span className="text-xs tracking-widest">SCROLL</span>
        <span className="h-8 w-px animate-pulse bg-gradient-to-b from-[var(--faint)] to-transparent" />
      </div>
    </section>
  );
}

function Row({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[var(--faint)]">{k}</span>
      <span className={accent ? "text-[var(--accent-4)]" : "text-[var(--muted)]"}>
        {v}
      </span>
    </div>
  );
}
