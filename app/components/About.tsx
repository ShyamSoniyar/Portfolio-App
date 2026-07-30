import { about } from "../lib/data";
import Section from "./Section";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

export default function About() {
  return (
    <Section id="about" index="01" title="About">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <div className="space-y-5">
            {about.body.map((p, i) => (
              <p key={i} className="text-lg leading-8 text-[var(--muted)]">
                {p}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <TiltCard className="p-7" max={6}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--faint)]">
              What I do
            </h3>
            <ul className="space-y-3">
              {about.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-[var(--fg)]/90">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{
                      background: "var(--accent-2)",
                      boxShadow: "0 0 10px var(--accent-2)",
                    }}
                  />
                  {h}
                </li>
              ))}
            </ul>
          </TiltCard>
        </Reveal>
      </div>
    </Section>
  );
}
