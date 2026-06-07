import { lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

const About = lazy(() => import("./components/About"));
const Skills = lazy(() => import("./components/Skills"));
const Projects = lazy(() => import("./components/Projects"));
const Certifications = lazy(() => import("./components/Certifications"));
const Journey = lazy(() => import("./components/Journey"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

function SectionFallback() {
  return <div className="py-20 flex justify-center">
    <div className="w-6 h-6 border-2 border-[var(--red)] border-t-transparent rounded-full animate-spin" />
  </div>;
}

export default function App() {
  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <Suspense fallback={<SectionFallback />}>
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Journey />
        <Contact />
        <Footer />
      </Suspense>
    </div>
  );
}
