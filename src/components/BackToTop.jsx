import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";
import { usePreferences } from "../context/preferences.js";

/** Bouton flottant sur téléphone et tablette, visible après un écran de défilement. */
export default function BackToTop() {
  const { t } = usePreferences();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label={t.footer.top}
      className={`back-to-top ${visible ? "is-visible" : ""}`}
    >
      <FaArrowUp aria-hidden="true" />
    </button>
  );
}
