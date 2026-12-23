import { Link } from "react-router";
import { usePreferences } from "../context/preferences.js";
import { profile } from "../data/index.js";

export default function Hero() {
  const { t } = usePreferences();
  return (
    <section id="accueil" data-stage="accueil" className="hero">
      <div className="hero-photo drift">
        <img
          src="/img/larissa.webp"
          width="617"
          height="617"
          fetchPriority="high"
          alt={t.hero.photoAlt}
        />
      </div>

      <div className="hero-text">
        <h1 className="hero-name">
          {profile.name}
          <br />
          {profile.lastname}
        </h1>
        <p className="mt-5 text-xl font-semibold md:text-2xl">{t.hero.role}</p>
        <p className="mt-3 text-lg text-ink/85">{t.hero.intro}</p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link to="/#projets" className="button button-full">
            {t.hero.seeProjects}
          </Link>
          <Link to="/#contact" className="button button-line">
            {t.hero.contactMe}
          </Link>
        </div>

        <p className="mt-6 text-ink/85">{t.hero.availability}</p>
      </div>
    </section>
  );
}
