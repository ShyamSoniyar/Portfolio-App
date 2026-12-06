import { skillGroups } from "../lib/data";
import Section from "./Section";
import Reveal from "./Reveal";
import SkillConstellation from "./SkillConstellation";

export default function Skills() {
  return (
    <Section id="skills" index="02" title="Skills">
      <Reveal>
        <p className="-mt-6 mb-6 max-w-lg text-[var(--muted)]">
          An orbital map of the stack I build with — hover to pause, or click
          any skill to see matching projects.
        </p>
      </Reveal>

      <Reveal delay={80}>
        <div className="surface rounded-[var(--radius)] p-2 sm:p-4">
          <SkillConstellation />
        </div>
      </Reveal>

      {/* Legend — accessible category summary */}
      <Reveal delay={140}>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {skillGroups.map((g, i) => (
            <li
              key={g.title}
              className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--muted)]"
            >
              <span className="inline-block h-2 w-2 rounded-full bg-[var(--fg)]" />
              <span>0{i + 1}</span>
              <span className="text-[var(--fg)]">{g.title}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
