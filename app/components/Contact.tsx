import { profile } from "../lib/data";
import Section from "./Section";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import CopyEmail from "./CopyEmail";

const subject = encodeURIComponent("Let's work together");
const body = encodeURIComponent(`Hi ${profile.name.split(" ")[0]},\n\n`);
const mailto = `mailto:${profile.email}?subject=${subject}&body=${body}`;

export default function Contact() {
  return (
    <Section id="contact" index="06" title="Get in touch">
      <Reveal>
        <TiltCard glow className="p-8 text-center sm:p-14" max={3}>
          <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Let&apos;s build something with{" "}
            <span className="text-gradient">depth</span>.
          </h3>
          <p className="mx-auto mt-4 max-w-md text-lg text-[var(--muted)]">
            Got a project, a role, or an idea? My inbox is open.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={mailto}
              className="glow-ring cta inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.03]"
            >
              Email me →
            </a>
            {/* Copy button for people who use webmail, not a mail client */}
            <CopyEmail email={profile.email} />
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3 border-t border-[var(--hairline)] pt-8">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="chip transition-colors hover:text-[var(--fg)]"
              >
                {s.label} · {s.handle}
              </a>
            ))}
          </div>
        </TiltCard>
      </Reveal>
    </Section>
  );
}
