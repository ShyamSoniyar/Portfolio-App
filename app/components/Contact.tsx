import { profile } from "../lib/data";
import Section from "./Section";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import CopyEmail from "./CopyEmail";
import QuickMessage from "./QuickMessage";

const subject = encodeURIComponent("Let's work together");
const body = encodeURIComponent(`Hi ${profile.name.split(" ")[0]},\n\n`);
const mailto = `mailto:${profile.email}?subject=${subject}&body=${body}`;

export default function Contact() {
  return (
    <Section id="contact" index="06" title="Get in touch">
      <Reveal>
        <TiltCard glow className="corner-ticks p-8 text-center sm:p-14">
          <h3 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--fg)] sm:text-4xl">
            Let&apos;s build something sharp.
          </h3>
          <p className="mx-auto mt-4 max-w-md text-lg text-[var(--muted)]">
            Got a project, a role, or an idea? My inbox is open.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={mailto}
              className="cta inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
            >
              Email me →
            </a>
            <CopyEmail email={profile.email} />
          </div>

          <QuickMessage email={profile.email} />

          <div className="mt-10 flex flex-wrap justify-center gap-3 border-t border-[var(--hairline)] pt-8">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="chip hover:border-[var(--fg)] hover:text-[var(--fg)]"
              >
                {s.label} · {s.handle} ↗
              </a>
            ))}
          </div>
        </TiltCard>
      </Reveal>
    </Section>
  );
}
