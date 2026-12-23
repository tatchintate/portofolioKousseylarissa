import { useEffect } from "react";
import { Link, useParams } from "react-router";
import Navbar from "../components/Navbar";
import ProjectVideo from "../components/ProjectVideo";
import Spotlight from "../components/Spotlight";
import { usePreferences } from "../context/preferences.js";
import { projects } from "../data/index.js";

export default function ProjectPage() {
  const { id } = useParams();
  const { t } = usePreferences();
  const index = projects.findIndex((project) => project.id === id);
  const project = projects[index];

  useEffect(() => {
    document.title = `${project?.title ?? t.project.notFound} | Larissa Koussey`;
  }, [project, t]);

  if (!project) {
    return (
      <>
        <Spotlight theme={{ ...projects[0].theme, night: "#1f0a15", day: "#ffe8ec" }} />
        <Navbar />
        <main id="contenu" className="page min-h-[80svh] pt-40">
          <h1 className="section-title">{t.project.notFound}</h1>
          <Link to="/#projets" className="button button-full mt-8">
            {t.project.back}
          </Link>
        </main>
      </>
    );
  }

  const text = t.projects.items[id];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <Spotlight theme={{ ...project.theme, x: 100, y: 0, size: 0.55 }} />
      <Navbar section="projets" />
      <main id="contenu" key={id} className="page pt-28 pb-24">
        <Link to="/#projets" className="text-link">
          {t.project.back}
        </Link>

        <div className="mt-8 grid items-end gap-x-14 gap-y-6 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="section-title">{project.title}</h1>
            <p className="mt-3 text-xl font-semibold">{text.kind}</p>
          </div>
          <div>
            <p className="text-lg">{text.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="button button-full"
              >
                {t.project.visit}
              </a>
              {project.codeUrl && (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-line"
                >
                  {t.project.code}
                </a>
              )}
            </div>
          </div>
        </div>

        <ProjectVideo project={project} />

        <div className="mt-16 grid gap-x-14 gap-y-10 lg:grid-cols-[2fr_1fr]">
          <section>
            <h2 className="block-title">{t.project.about}</h2>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-lg">
              {text.points.map((point) => (
                <li key={point} className="max-w-[42rem]">
                  {point}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="block-title">{t.project.tools}</h2>
            <ul className="mt-5 space-y-1.5 text-lg">
              {text.tech.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-20">
          <h2 className="block-title">{t.project.screens}</h2>
          <div className="gallery">
            {text.captions.map((caption, i) => (
              <figure key={caption} className={`gallery-${i + 1}`}>
                <img
                  src={`/img/projets/${id}-d${i + 1}.webp`}
                  width="1440"
                  height="900"
                  loading="lazy"
                  alt={`${project.title}, ${t.projects.onDesktop}`}
                />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
            {[1, 2].map((n) => (
              <figure key={n} className={`gallery-phone gallery-phone-${n}`}>
                <img
                  src={`/img/projets/${id}-m${n}.webp`}
                  width="600"
                  height="1298"
                  loading="lazy"
                  alt={`${project.title}, ${t.projects.onPhone}`}
                />
              </figure>
            ))}
          </div>
        </section>

        <nav className="mt-20 border-t border-ink/30 pt-8">
          <p>{t.project.next}</p>
          <Link to={`/projets/${next.id}`} className="next-project">
            {next.title}
          </Link>
        </nav>
      </main>
    </>
  );
}
