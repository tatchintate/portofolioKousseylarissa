import { Link } from "react-router";
import { usePreferences } from "../context/preferences.js";
import { projects } from "../data/index.js";

function ProjectScene({ project }) {
  const { t } = usePreferences();
  const text = t.projects.items[project.id];
  const path = `/projets/${project.id}`;

  return (
    <li id={project.id} data-stage={project.id} className="scene">
      {/* Le lien principal est le bouton : l'image double ce lien pour la souris. */}
      <Link
        to={path}
        tabIndex={-1}
        aria-hidden="true"
        className="scene-visual"
        style={{
          "--light": project.theme.light,
          "--x": project.theme.x,
          "--y": project.theme.y,
        }}
      >
        <img
          src={`/img/projets/${project.id}.webp`}
          width="1440"
          height="900"
          loading="lazy"
          alt=""
          className="scene-desktop"
        />
        <img
          src={`/img/projets/${project.id}-mobile.webp`}
          width="480"
          height="1039"
          loading="lazy"
          alt=""
          className="scene-phone"
        />
      </Link>

      <div className="scene-text">
        <h3 className="scene-title">{project.title}</h3>
        <p className="mt-4 max-w-[32rem] text-lg">{text.summary}</p>
        <p className="mt-3 mb-6 text-ink/85">{text.tech.join(", ")}</p>
        <Link to={path} className="button button-full">
          {t.projects.discover}
          <span className="sr-only"> {project.title}</span>
        </Link>
      </div>
    </li>
  );
}

function ProjectRow({ project }) {
  const { t } = usePreferences();
  const text = t.projects.items[project.id];
  return (
    <li className="grid items-center gap-x-8 gap-y-4 border-t border-ink/25 py-5 md:grid-cols-[1fr_1.4fr_auto]">
      <div>
        <h3 className="font-display text-xl font-extrabold">{project.title}</h3>
        <p className="text-ink/85">{text.kind}</p>
      </div>
      <p className="text-ink/85">{text.tech.join(", ")}</p>
      <Link
        to={`/projets/${project.id}`}
        className="button button-small button-full w-fit"
      >
        {t.projects.discover}
        <span className="sr-only"> {project.title}</span>
      </Link>
    </li>
  );
}

export default function Projects({ view, onViewChange, stage }) {
  const { t } = usePreferences();
  const inScene = projects.some((project) => project.id === stage);
  const views = [
    { id: "scenes", label: t.projects.asImages },
    { id: "liste", label: t.projects.asList },
  ];

  return (
    <section id="projets" aria-labelledby="projets-titre" className="relative">
      <div className="page flex flex-wrap items-center justify-between gap-6 pt-24 pb-4">
        <h2 id="projets-titre" className="section-title">
          {t.projects.title}
        </h2>
        <div
          role="group"
          aria-label={t.projects.display}
          className="flex rounded-full border border-ink/40 bg-ground/60 p-1"
        >
          {views.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={view === option.id}
              onClick={() => onViewChange(option.id)}
              className={`cursor-pointer rounded-full px-5 py-2 transition-colors ${
                view === option.id ? "bg-ink text-ground" : "hover:bg-ink/15"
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
            aria-label={t.projects.goTo}
            className={`scene-dots ${inScene ? "is-visible" : ""}`}
          >
            {projects.map((project) => (
              <Link
                key={project.id}
                to={`/#${project.id}`}
                aria-label={project.title}
                aria-current={stage === project.id ? "true" : undefined}
              />
            ))}
          </nav>
        </>
      ) : (
        <ul data-stage="liste" className="page pb-20">
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </ul>
      )}
    </section>
  );
}
