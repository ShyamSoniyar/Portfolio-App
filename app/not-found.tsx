import Link from "next/link";
import Background from "./components/Background";

export default function NotFound() {
  return (
    <>
      <Background />
      <main className="relative grid min-h-[100svh] place-items-center px-6">
        <div className="glass max-w-md rounded-[var(--radius)] p-10 text-center">
          <div className="text-6xl font-semibold text-gradient">404</div>
          <h1 className="mt-4 text-xl font-semibold text-[var(--fg)]">
            This page drifted off into space.
          </h1>
          <p className="mt-2 text-[var(--muted)]">
            The link may be broken, or the page has moved.
          </p>
          <Link
            href="/"
            className="glow-ring mt-8 inline-flex items-center gap-2 rounded-full cta px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03]"
          >
            ← Back home
          </Link>
        </div>
      </main>
    </>
  );
}
