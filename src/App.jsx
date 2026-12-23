import { useState } from "react";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Spotlight from "./components/Spotlight";
import { projects } from "./data/index.js";
import { useActiveStage } from "./hooks/useActiveStage";
import { usePointerDrift } from "./hooks/usePointerDrift";

const ROSE = { night: "#1f0a15", light: "#d9486a" };

const THEMES = {
  accueil: { ...ROSE, x: 72, y: 52, size: 1.12 },
  liste: { ...ROSE, x: 100, y: 10, size: 0.8 },
  parcours: { ...ROSE, x: 50, y: 100, size: 1 },
  contact: { ...ROSE, x: 84, y: 24, size: 1.1 },
  ...Object.fromEntries(projects.map(({ id, theme }) => [id, theme])),
};

const SECTIONS = ["accueil", "parcours", "contact"];

export default function App() {
  const [view, setView] = useState("scenes");
  const stage = useActiveStage(view);
  usePointerDrift();

  return (
    <>
      <a href="#projets" className="skip-link">
        Aller aux projets
      </a>
      <Spotlight theme={THEMES[stage]} />
      <Navbar section={SECTIONS.includes(stage) ? stage : "projets"} />
      <main>
        <Hero />
        <Projects view={view} onViewChange={setView} stage={stage} />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
