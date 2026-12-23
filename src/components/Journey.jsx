import { education, experiences, profile, skills } from "../data/index.js";

export default function Journey() {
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
            Parcours
          </h2>
          {profile.cvUrl && (
            <a href={profile.cvUrl} download className="button button-dark">
              Télécharger mon CV
            </a>
          )}
        </div>

        <ol className="mt-14">
          {experiences.map((job) => (
            <li
              key={job.period}
              className="grid gap-x-10 gap-y-2 border-t border-night/20 py-8 md:grid-cols-[13rem_1fr_1.3fr]"
            >
              <p className="font-display text-xl font-extrabold text-rose-deep">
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

        <div className="mt-16 grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h3 className="block-title">Ce que je sais faire</h3>
            <dl className="mt-6 space-y-5">
              {skills.map((skill) => (
                <div key={skill.use}>
                  <dt className="font-semibold">{skill.use}</dt>
                  <dd className="max-w-[36rem]">{skill.items}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="block-title">Formation et certifications</h3>
            <ul className="mt-6 space-y-5">
              {education.map((item) => (
                <li key={item.title}>
                  <p className="font-semibold">{item.title}</p>
                  <p>{item.place}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
