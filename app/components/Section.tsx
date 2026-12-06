import Reveal from "./Reveal";

export default function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="relative mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-16 sm:py-24 lg:py-28"
    >
      <Reveal>
        <div className="mb-8 flex items-end gap-3 sm:mb-12 sm:gap-4">
          <span className="font-mono text-xs tracking-widest text-[var(--faint)]">
            {index}
          </span>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--fg)] sm:text-4xl">
            {title}
          </h2>
          <span className="mb-2 h-px flex-1 bg-[var(--hairline)]" />
        </div>
      </Reveal>
      {children}
    </section>
  );
}
