import { Link } from "react-router";
import { usePreferences } from "../context/preferences.js";
import { projects, services } from "../data/index.js";

export default function Services() {
  const { t } = usePreferences();
  return (
    <section
      id="services"
      data-stage="services"
      aria-labelledby="services-titre"
      className="page full-bleed pt-24 pb-8"
    >
      <h2 id="services-titre" className="section-title">
        {t.services.title}
      </h2>
      <ul className="services-grid">
        {services.map((service) => {
          const Icon = service.icon;
          const text = t.services.items[service.id];
          const example = projects.find(({ id }) => id === service.project);
          return (
            <li key={service.id} className="service">
              <Icon aria-hidden="true" className="text-3xl text-accent" />
              <h3>{text.title}</h3>
              <p>{text.text}</p>
              {example && (
                <Link to={`/projets/${example.id}`}>
                  {t.services.proof}
                  <span className="sr-only"> : {example.title}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
