import Link from "next/link";
import Background from "./components/Background";

export default function NotFound() {
  return (
    <>
      <Background />
      <main id="main-content" className="relative grid min-h-[100svh] place-items-center px-6">
        <div className="surface max-w-md rounded-[var(--radius)] p-10 text-center">
          <div className="font-mono text-6xl font-semibold tracking-tighter text-[var(--fg)]">
            404
          </div>
          <h1 className="mt-4 text-xl font-semibold tracking-tight text-[var(--fg)]">
            This page drifted off the grid.
          </h1>
          <p className="mt-2 text-[var(--muted)]">
            The link may be broken, or the page has moved.
          </p>
          <Link
            href="/"
            className="cta mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            ← Back home
          </Link>
        </div>
      </main>
    </>
  );
}
