import { usePreferences } from "../context/preferences.js";
import { aboutIcons } from "../data/index.js";

function Topic({ topic }) {
  const Icon = aboutIcons[topic.id];
  return (
    <li className="flex gap-4">
      <Icon aria-hidden="true" className="mt-1 shrink-0 text-2xl text-accent" />
      <div>
        <h4 className="text-lg font-semibold">{topic.title}</h4>
        <p className="text-ink/85">{topic.text}</p>
      </div>
    </li>
  );
}

export default function About() {
  const { t } = usePreferences();
  const { about } = t;
  return (
    <section
      id="apropos"
      data-stage="apropos"
      aria-labelledby="apropos-titre"
      className="page band pt-24 pb-20"
    >
      <div className="about-intro">
        <h2 id="apropos-titre" className="section-title">
          {about.title}
        </h2>
        <img
          src="/img/larissa-apropos.webp"
          width="800"
          height="1038"
          loading="lazy"
          alt={about.photo}
          className="about-photo"
        />
        <div>
          <p className="text-2xl leading-snug font-semibold md:text-3xl">
            {about.lead}
          </p>
          <div className="mt-6 max-w-[38rem] space-y-4 text-lg">
            {about.text.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <div>
          <h3 className="block-title">{about.likesTitle}</h3>
          <ul className="mt-6 space-y-6">
            {about.likes.map((topic) => (
              <Topic key={topic.id} topic={topic} />
            ))}
          </ul>
        </div>
        <div>
          <h3 className="block-title">{about.nextTitle}</h3>
          <ul className="mt-6 space-y-6">
            {about.next.map((topic) => (
              <Topic key={topic.id} topic={topic} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
