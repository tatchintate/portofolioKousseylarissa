import { useEffect, useState } from "react";
import Contact from "../components/Contact";
import Hero from "../components/Hero";
import Journey from "../components/Journey";
import Navbar from "../components/Navbar";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Spotlight from "../components/Spotlight";
import Testimonials from "../components/Testimonials";
import { usePreferences } from "../context/preferences.js";
import { projects } from "../data/index.js";
import { useActiveStage } from "../hooks/useActiveStage";

const ROSE = { night: "#1f0a15", day: "#ffe8ec", light: "#d9486a" };

const THEMES = {
  accueil: { ...ROSE, x: 74, y: 53, size: 1.1 },
  liste: { ...ROSE, x: 102, y: 8, size: 0.7 },
  competences: { ...ROSE, x: -4, y: 104, size: 0.7 },
  parcours: { ...ROSE, x: 50, y: 100, size: 1 },
  temoignages: { ...ROSE, x: 96, y: 60, size: 0.8 },
  contact: { ...ROSE, x: 88, y: 40, size: 0.9 },
  ...Object.fromEntries(projects.map(({ id, theme }) => [id, theme])),
};

const SECTIONS = ["accueil", "competences", "parcours", "temoignages", "contact"];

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
      <Navbar section={SECTIONS.includes(stage) ? stage : "projets"} />
      <main id="contenu">
        <Hero />
        <Skills />
        <Projects view={view} onViewChange={setView} stage={stage} />
        <Journey />
        <Testimonials />
        <Contact />
      </main>
    </>
  );
}
