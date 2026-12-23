import { usePreferences } from "../context/preferences.js";
import { mailUrl, whatsappUrl } from "../data/index.js";

export default function WorkWithMe() {
  const { t } = usePreferences();
  const { work } = t;
  return (
    <section
      id="collaborer"
      data-stage="collaborer"
      aria-labelledby="collaborer-titre"
      className="page pt-20 pb-12"
    >
      <h2 id="collaborer-titre" className="section-title">
        {work.title}
      </h2>

      <ul className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
        {work.ways.map((way) => (
          <li key={way.title} className="border-t-2 border-ink pt-5">
            <h3 className="block-title">{way.title}</h3>
            <p className="mt-4">{way.text}</p>
            <p className="mt-3 text-accent">{way.ideal}</p>
          </li>
        ))}
      </ul>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-x-12 gap-y-6 rounded-[1.75rem] bg-ink p-7 text-ground md:p-10">
        <div>
          <h3 className="font-display text-3xl font-extrabold">
            {work.customTitle}
          </h3>
          <p className="mt-2 max-w-[30rem] text-lg">{work.customText}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappUrl(work.message)}
            target="_blank"
            rel="noreferrer"
            className="button bg-ground text-ink hover:opacity-85"
          >
            {work.byWhatsapp}
          </a>
          <a
            href={mailUrl(work.subject)}
            className="button border-current hover:bg-ground hover:text-ink"
          >
            {work.byEmail}
          </a>
        </div>
      </div>
    </section>
  );
}
