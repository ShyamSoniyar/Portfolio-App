import { skillGroups } from "../lib/data";
import Section from "./Section";
import Reveal from "./Reveal";
import SkillConstellation from "./SkillConstellation";

export default function Skills() {
  return (
    <Section id="skills" index="02" title="Skills">
      <Reveal>
        <p className="-mt-6 mb-6 max-w-lg text-[var(--muted)]">
          A living map of the stack I build with — hover a bubble, or push the
          cursor through to scatter them.
        </p>
      </Reveal>

      <Reveal delay={80}>
        <div className="glass rounded-[var(--radius)] p-2 sm:p-4">
          <SkillConstellation />
        </div>
      </Reveal>

      {/* Legend — also the accessible category summary */}
      <Reveal delay={140}>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {skillGroups.map((g) => (
            <li key={g.title} className="flex items-center gap-2 text-sm text-[var(--muted)]">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: g.accent, boxShadow: `0 0 10px ${g.accent}` }}
              />
              {g.title}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
