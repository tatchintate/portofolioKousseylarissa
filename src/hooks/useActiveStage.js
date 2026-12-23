import { useEffect, useState } from "react";

/**
 * Renvoie l'identifiant de l'élément [data-stage] qui occupe le centre de l'écran.
 * Fonctionne pour le défilement vertical comme pour le carrousel horizontal mobile.
 * `refreshKey` relance l'observation quand les éléments affichés changent.
 */
export function useActiveStage(refreshKey) {
  const [stage, setStage] = useState("accueil");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entered = entries.find((entry) => entry.isIntersecting);
        if (entered) setStage(entered.target.dataset.stage);
      },
      { rootMargin: "-49% -49% -49% -49%" },
    );

    document
      .querySelectorAll("[data-stage]")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [refreshKey]);

  return stage;
}
