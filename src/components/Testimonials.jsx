import { usePreferences } from "../context/preferences.js";
import { profile, testimonials, whatsappUrl } from "../data/index.js";

export default function Testimonials() {
  const { lang, t } = usePreferences();
  const text = t.testimonials;
  const mail = `mailto:${profile.email}?subject=${encodeURIComponent(text.subject)}`;

  return (
    <section
      id="temoignages"
      data-stage="temoignages"
      aria-labelledby="temoignages-titre"
      className="page py-24"
    >
      <h2 id="temoignages-titre" className="section-title">
        {text.title}
      </h2>

      {testimonials.length > 0 && (
        <ul className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
          {testimonials.map((item) => (
            <li key={item.name}>
              <figure>
                <blockquote className="text-xl">{item.quote[lang]}</blockquote>
                <figcaption className="mt-4">
                  <span className="block font-semibold">{item.name}</span>
                  <span className="text-ink/85">{item.role[lang]}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-10 max-w-[38rem]">
        <h3 className="block-title">{text.invite}</h3>
        <p className="mt-3 text-lg">{text.inviteText}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappUrl(text.message)}
            target="_blank"
            rel="noreferrer"
            className="button button-full"
          >
            {text.byWhatsapp}
          </a>
          <a href={mail} className="button button-line">
            {text.byEmail}
          </a>
        </div>
      </div>
    </section>
  );
}
