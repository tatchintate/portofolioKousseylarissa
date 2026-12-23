import { usePreferences } from "../context/preferences.js";
import { skills } from "../data/index.js";

function SkillDisc({ skill }) {
  const Icon = skill.icon;
  return (
    <li
      className={`skill skill-${skill.size}`}
      style={{
        "--wx": skill.wide[0],
        "--wy": skill.wide[1],
        "--tx": skill.tall[0],
        "--ty": skill.tall[1],
        "--disc": skill.color,
        "--disc-ink": skill.ink,
      }}
    >
      <div className="skill-disc">
        <Icon aria-hidden="true" />
        {skill.name}
      </div>
    </li>
  );
}

export default function Skills() {
  const { t } = usePreferences();
  return (
    <section
      id="competences"
      data-stage="competences"
      aria-labelledby="competences-titre"
      className="page band skills"
    >
      <div>
        <h2 id="competences-titre" className="section-title">
          {t.skills.title}
        </h2>
        <div className="mt-6 max-w-[30rem] space-y-4 text-xl">
          {t.skills.text.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <p className="mt-6 max-w-[30rem] text-ink/85">{t.skills.languages}</p>
      </div>

      <ul className="skill-field">
        {skills.map((skill) => (
          <SkillDisc key={skill.name} skill={skill} />
        ))}
      </ul>
    </section>
  );
}
