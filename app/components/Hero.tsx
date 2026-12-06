"use client";

import { profile } from "../lib/data";
import TiltCard from "./TiltCard";
import Reveal from "./Reveal";
import ResumeButton from "./ResumeButton";
import LocalTime from "./LocalTime";
import CountUp from "./CountUp";

export default function Hero() {
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-center gap-10 px-6 pt-28 pb-16 sm:gap-12 lg:flex-row lg:items-center"
    >
      {/* Left: copy */}
      <div className="flex-1">
        <Reveal>
          <span className="chip mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--fg)] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--fg)]" />
            </span>
            Available for work
          </span>
        </Reveal>

        <Reveal delay={60}>
          <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--fg)] sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
        </Reveal>

        <Reveal delay={120}>
          <p className="mt-4 text-xl font-medium tracking-[-0.01em] text-[var(--fg)]/85 sm:text-2xl">
            {profile.role}
          </p>
        </Reveal>

        <Reveal delay={180}>
          <p className="mt-5 max-w-lg text-lg leading-8 text-[var(--muted)]">
            {profile.tagline}
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="cta inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              Let&apos;s talk →
            </a>
            <ResumeButton className="surface surface-interactive inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[var(--fg)] hover:border-[var(--fg)]" />
          </div>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-[var(--hairline)] pt-8 sm:mt-12">
            {profile.stats.map((s) => (
              <div key={s.label}>
                <div className="font-mono text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-3xl">
                  <CountUp value={s.value} />
                </div>
                <div className="mt-0.5 text-xs uppercase tracking-widest text-[var(--faint)]">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Right: editorial specification card */}
      <div className="flex-1 lg:max-w-md">
        <Reveal delay={150}>
          <TiltCard glow className="corner-ticks p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-xl bg-[var(--cta-bg)] font-mono text-lg font-bold text-[var(--cta-fg)]">
                {initials}
              </div>
              <div>
                <div className="text-lg font-semibold tracking-tight text-[var(--fg)]">
                  {profile.name}
                </div>
                <div className="text-sm text-[var(--muted)]">
                  {profile.location}
                </div>
              </div>
            </div>

            <div className="my-6 h-px w-full bg-[var(--hairline)]" />

            <div className="space-y-3 font-mono text-sm">
              <Row k="focus" v="frontend · motion · systems" />
              <Row k="stack" v="ts · react · next · node" />
              <div className="flex items-center justify-between gap-4">
                <span className="text-[var(--faint)]">local</span>
                <LocalTime />
              </div>
              <Row k="status" v="open to projects" strong />
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="chip hover:border-[var(--fg)] hover:text-[var(--fg)]"
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          </TiltCard>
        </Reveal>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[var(--faint)] lg:flex">
        <span className="font-mono text-[10px] tracking-[0.25em]">SCROLL</span>
        <span className="h-8 w-px bg-gradient-to-b from-[var(--faint)] to-transparent" />
      </div>
    </section>
  );
}

function Row({ k, v, strong }: { k: string; v: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-[var(--faint)]">{k}</span>
      <span className={strong ? "font-medium text-[var(--fg)]" : "text-[var(--muted)]"}>
        {v}
      </span>
    </div>
  );
}
