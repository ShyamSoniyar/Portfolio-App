import { education } from "../lib/data";
import Section from "./Section";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

export default function Education() {
  return (
    <Section id="education" index="05" title="Education">
      <div className="grid gap-6 sm:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.degree + e.institution} delay={i * 90}>
            <TiltCard className="h-full p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--cta-bg)] text-[var(--cta-fg)]">
                  <CapIcon />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold leading-snug tracking-tight text-[var(--fg)]">
                    {e.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--muted)]">
                    {e.institution}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <span className="font-mono text-xs text-[var(--faint)]">
                      {e.period}
                    </span>
                    {e.detail && (
                      <>
                        <span className="h-1 w-1 rounded-full bg-[var(--hairline-strong)]" />
                        <span className="font-mono text-xs text-[var(--fg)]">
                          {e.detail}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function CapIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M22 10 12 5 2 10l10 5 10-5Z" />
      <path d="M6 12v5c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-5" />
      <path d="M22 10v5" />
    </svg>
  );
}
