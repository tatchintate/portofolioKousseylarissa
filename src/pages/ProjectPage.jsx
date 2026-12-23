import { useEffect } from "react";
import { Link, useParams } from "react-router";
import Gallery from "../components/Gallery";
import Navbar from "../components/Navbar";
import ProjectVideo from "../components/ProjectVideo";
import { usePreferences } from "../context/preferences.js";
import { projects, whatsappUrl } from "../data/index.js";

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
      <Navbar section="projets" />
      <main id="contenu" key={id} className="page pt-28 pb-20">
        <Link to="/#projets" className="text-link">
          {t.project.back}
        </Link>

        <header className="mt-8 grid items-start gap-x-20 gap-y-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h1 className="section-title">{project.title}</h1>
            <p className="mt-3 text-xl font-semibold text-accent">
              {text.kind}
            </p>
            <p className="mt-6 max-w-[40rem] text-xl">{text.summary}</p>
            <div className="mt-7 flex flex-wrap gap-3">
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

          <dl className="project-facts">
            <div>
              <dt>{t.project.context}</dt>
              <dd>{text.context}</dd>
            </div>
            <div>
              <dt>{t.project.tools}</dt>
              <dd>{text.tech.join(", ")}</dd>
            </div>
          </dl>
        </header>

        <ProjectVideo project={project} />

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          <section className="rounded-[1.75rem] border border-ink/30 p-7 md:p-9">
            <h2 className="block-title">{t.project.need}</h2>
            <p className="mt-4 text-lg">{text.need}</p>
          </section>
          <section className="rounded-[1.75rem] bg-ink p-7 text-ground md:p-9">
            <h2 className="block-title">{t.project.answer}</h2>
            <p className="mt-4 text-lg">{text.answer}</p>
          </section>
        </div>

        <section className="mt-16">
          <h2 className="block-title">{t.project.about}</h2>
          <ul className="mt-6 grid gap-x-14 gap-y-6 text-lg md:grid-cols-2">
            {text.points.map((point) => (
              <li key={point} className="border-t border-ink/30 pt-4">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-20">
          <h2 className="block-title">{t.project.screens}</h2>
          <Gallery project={project} captions={text.captions} />
        </section>

        <div className="mt-24 flex flex-wrap items-end justify-between gap-x-16 gap-y-10 border-t border-ink/30 pt-10">
          <div>
            <h2 className="block-title">{t.project.similar}</h2>
            <a
              href={whatsappUrl(`${t.project.similarMessage}${project.title}.`)}
              target="_blank"
              rel="noreferrer"
              className="button button-full mt-5"
            >
              {t.project.similarAction}
            </a>
          </div>
          <nav aria-label={t.project.next}>
            <p>{t.project.next}</p>
            <Link to={`/projets/${next.id}`} className="next-project">
              {next.title}
            </Link>
          </nav>
        </div>
      </main>
    </>
  );
}
