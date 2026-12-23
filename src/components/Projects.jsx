import { projects } from "../data/index.js";
import ProjectLinks from "./ProjectLinks";

const VIEWS = [
  { id: "scenes", label: "En images" },
  { id: "liste", label: "En liste" },
];

function ProjectScene({ project }) {
  return (
    <li id={project.id} data-stage={project.id} className="scene">
      <div className="scene-visual" style={{ "--light": project.theme.light }}>
        <img
          src={`/img/projets/${project.id}.webp`}
          width="1440"
          height="900"
          loading="lazy"
          alt={`Page d'accueil de ${project.title} sur ordinateur`}
          className="scene-desktop"
        />
        <img
          src={`/img/projets/${project.id}-mobile.webp`}
          width="480"
          height="1039"
          loading="lazy"
          alt={`${project.title} sur téléphone`}
          className="scene-phone"
        />
      </div>

      <div className="scene-text">
        <h3 className="scene-title">{project.title}</h3>
        <p className="mt-5 max-w-[32rem] text-lg md:text-xl">
          {project.summary}
        </p>
        {project.detail && (
          <p className="mt-3 max-w-[32rem] text-blush/85">{project.detail}</p>
        )}
        <p className="mt-4 mb-6 text-blush/85">{project.tech.join(", ")}</p>
        <ProjectLinks project={project} />
      </div>
    </li>
  );
}

function ProjectRow({ project }) {
  return (
    <li className="grid items-center gap-x-8 gap-y-4 border-t border-blush/25 py-6 md:grid-cols-[1fr_1.4fr_auto]">
      <div>
        <h3 className="font-display text-2xl font-extrabold">
          {project.title}
        </h3>
        <p className="text-blush/85">{project.kind}</p>
      </div>
      <p className="text-blush/85">{project.tech.join(", ")}</p>
      <ProjectLinks project={project} compact />
    </li>
  );
}

export default function Projects({ view, onViewChange, stage }) {
  const inScene = projects.some((project) => project.id === stage);

  return (
    <section id="projets" aria-labelledby="projets-titre" className="relative">
      <div className="page flex flex-wrap items-end justify-between gap-6 pt-28 pb-6">
        <h2 id="projets-titre" className="section-title">
          Projets
        </h2>
        <div
          role="group"
          aria-label="Affichage des projets"
          className="flex rounded-full border border-blush/40 p-1"
        >
          {VIEWS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={view === option.id}
              onClick={() => onViewChange(option.id)}
              className={`cursor-pointer rounded-full px-5 py-2 transition-colors ${
                view === option.id
                  ? "bg-blush text-night"
                  : "hover:bg-blush/15"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {view === "scenes" ? (
        <>
          <ul className="scenes">
            {projects.map((project) => (
              <ProjectScene key={project.id} project={project} />
            ))}
          </ul>
          <nav
            aria-label="Aller à un projet"
            className={`scene-dots ${inScene ? "is-visible" : ""}`}
          >
            {projects.map((project) => (
              <a
                key={project.id}
                href={`#${project.id}`}
                aria-label={project.title}
                aria-current={stage === project.id ? "true" : undefined}
              />
            ))}
          </nav>
        </>
      ) : (
        <ul data-stage="liste" className="page pb-28">
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </ul>
      )}
    </section>
  );
}
