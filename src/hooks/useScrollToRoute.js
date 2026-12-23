import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

/** Au changement de page : va à l'ancre demandée, sinon en haut. */
export function useScrollToRoute() {
  const { pathname, hash, key } = useLocation();
  const previousPath = useRef(null);

  useEffect(() => {
    // Défilement animé seulement à l'intérieur d'une même page.
    const behavior = previousPath.current === pathname ? "smooth" : "instant";
    const samePage = previousPath.current === pathname;
    previousPath.current = pathname;

    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({
        behavior: calm ? "instant" : behavior,
        block: "start",
        inline: "center",
      });
    } else if (!samePage || !hash) {
      window.scrollTo({ top: 0, behavior });
    }
  }, [pathname, hash, key]);
}
