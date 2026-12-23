import { usePreferences } from "../context/preferences.js";
import { profile } from "../data/index.js";

export default function Journey() {
  const { t } = usePreferences();
  const { experiences, education } = t.journey;

  return (
    <section
      id="parcours"
      data-stage="parcours"
      aria-labelledby="parcours-titre"
      className="journey"
    >
      <div className="page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="parcours-titre" className="section-title">
            {t.journey.title}
          </h2>
          {profile.cvUrl && (
            <a href={profile.cvUrl} download className="button button-full">
              {t.journey.cv}
            </a>
          )}
        </div>

        <ol className="mt-10">
          {experiences.map((job) => (
            <li
              key={job.period}
              className="grid gap-x-10 gap-y-2 border-t border-ink/20 py-8 md:grid-cols-[13rem_1fr_1.3fr]"
            >
              <p className="font-display text-xl font-extrabold text-accent">
                {job.period}
              </p>
              <div>
                <h3 className="text-xl font-semibold">{job.role}</h3>
                <p>{job.company}</p>
              </div>
              <p className="max-w-[36rem]">{job.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <h3 className="block-title">{t.journey.educationTitle}</h3>
          <ul className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-3">
            {education.map((item) => (
              <li key={item.title}>
                <p className="text-lg font-semibold">{item.title}</p>
                <p>{item.place}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
