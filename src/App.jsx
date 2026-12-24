import { Route, Routes } from "react-router";
import BackToTop from "./components/BackToTop";
import Footer from "./components/Footer";
import { usePreferences } from "./context/preferences.js";
import { usePointerDrift } from "./hooks/usePointerDrift";
import { useScrollToRoute } from "./hooks/useScrollToRoute";
import Home from "./pages/Home";
import ProjectPage from "./pages/ProjectPage";

export default function App() {
  const { t } = usePreferences();
  usePointerDrift();
  useScrollToRoute();

  return (
    <>
      <a href="#contenu" className="skip-link">
        {t.nav.skip}
      </a>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projets/:id" element={<ProjectPage />} />
        <Route path="*" element={<ProjectPage />} />
      </Routes>
      <Footer />
      <BackToTop />
    </>
  );
}
