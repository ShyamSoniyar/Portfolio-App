import { profile } from "./lib/data";
import Background from "./components/Background";
import Dock from "./components/Dock";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <>
      <Background />
      <Dock />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <footer className="mx-auto w-full max-w-6xl px-6 py-10 text-center text-sm text-[var(--faint)]">
        © {new Date().getFullYear()} {profile.name}. Built with Next.js — liquid
        glass &amp; spatial UI.
      </footer>
    </>
  );
}
