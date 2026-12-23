import { useEffect, useState } from "react";
import About from "../components/About";
import Contact from "../components/Contact";
import Hero from "../components/Hero";
import Journey from "../components/Journey";
import Navbar from "../components/Navbar";
import Projects from "../components/Projects";
import Services from "../components/Services";
import Skills from "../components/Skills";
import Spotlight from "../components/Spotlight";
import Testimonials from "../components/Testimonials";
import WorkWithMe from "../components/WorkWithMe";
import { usePreferences } from "../context/preferences.js";
import { projects } from "../data/index.js";
import { useActiveStage } from "../hooks/useActiveStage";

const ROSE = { night: "#1f0a15", day: "#ffe8ec", light: "#d9486a" };

// `glow: 0` : pas de rond derrière cette section.
const THEMES = {
  accueil: { ...ROSE, x: 74, y: 53, size: 1.1 },
  liste: { ...ROSE, x: 102, y: 8, size: 0.7, glow: 0.28 },
  apropos: { ...ROSE, x: 90, y: 30, size: 0.6, glow: 0 },
  services: { ...ROSE, x: 100, y: 50, size: 0.6, glow: 0 },
  collaborer: { ...ROSE, x: 102, y: 100, size: 0.7, glow: 0.28 },
  competences: { ...ROSE, x: 90, y: 50, size: 0.6, glow: 0 },
  parcours: { ...ROSE, x: 50, y: 100, size: 1, glow: 0.28 },
  temoignages: { ...ROSE, x: 96, y: 60, size: 0.8, glow: 0.28 },
  contact: { ...ROSE, x: 88, y: 40, size: 0.9, glow: 0.28 },
  ...Object.fromEntries(projects.map(({ id, theme }) => [id, theme])),
};

// Section du menu à mettre en évidence quand elle ne porte pas le nom de la scène.
const NAV_SECTION = {
  collaborer: "services",
  liste: "projets",
  ...Object.fromEntries(projects.map(({ id }) => [id, "projets"])),
};

export default function Home() {
  const { t } = usePreferences();
  const [view, setView] = useState("scenes");
  const stage = useActiveStage(view);

  useEffect(() => {
    document.title = t.meta.title;
  }, [t]);

  return (
    <>
      <Spotlight theme={THEMES[stage]} />
      <Navbar section={NAV_SECTION[stage] ?? stage} />
      <main id="contenu">
        <Hero />
        <About />
        <Skills />
        <Projects view={view} onViewChange={setView} stage={stage} />
        <Services />
        <WorkWithMe />
        <Journey />
        <Testimonials />
        <Contact />
      </main>
    </>
  );
}
