import { profile } from "../data/index.js";

export default function Hero() {
  return (
    <section id="accueil" data-stage="accueil" className="hero">
      <div className="hero-photo drift">
        <img
          src="/img/larissa.webp"
          width="617"
          height="617"
          fetchPriority="high"
          alt="Portrait de Larissa Koussey dans un cercle de lumière rose, son ombre projetée sur le mur"
        />
      </div>

      <div className="hero-text">
        <h1 className="hero-name">
          {profile.name}
          <br />
          {profile.lastname}
        </h1>
        <p className="mt-5 text-2xl font-semibold md:text-3xl">
          {profile.role}
        </p>
        <p className="mt-3 max-w-[30rem] text-lg text-blush/85">
          {profile.intro}
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#projets" className="button button-full">
            Voir mes projets
          </a>
          <a href="#contact" className="button button-line">
            Me contacter
          </a>
        </div>

        <p className="mt-6 text-blush/85">
          {profile.availability}, depuis {profile.location}.
        </p>
      </div>
    </section>
  );
}
