import { experience } from "../lib/data";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <Section id="experience" index="04" title="The Path">
      <div className="relative pl-8">
        {/* Timeline spine */}
        <span
          aria-hidden
          className="absolute left-2 top-1 bottom-1 w-px"
          style={{
            background:
              "linear-gradient(var(--fg), var(--hairline-strong), transparent)",
          }}
        />
        <div className="space-y-6">
          {experience.map((job, i) => (
            <Reveal key={job.role + job.company} delay={i * 90}>
              <div className="relative">
                {/* Node */}
                <span
                  aria-hidden
                  className="absolute -left-[26px] top-6 h-3 w-3 rounded-full bg-[var(--fg)] ring-4 ring-[var(--bg)]"
                />
                <div className="surface lift rounded-[var(--radius)] p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
                      {job.role}{" "}
                      <span className="font-normal text-[var(--muted)]">
                        @ {job.company}
                      </span>
                    </h3>
                    <span className="font-mono text-xs uppercase tracking-wider text-[var(--faint)]">
                      {job.period}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5 leading-7 text-[var(--muted)]">
                        <span className="text-[var(--faint)]">—</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
