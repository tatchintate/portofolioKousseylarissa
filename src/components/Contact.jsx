import { usePreferences } from "../context/preferences.js";
import { contacts, profile } from "../data/index.js";

export default function Contact() {
  const { t } = usePreferences();
  return (
    <section
      id="contact"
      data-stage="contact"
      aria-labelledby="contact-titre"
      className="page py-24"
    >
      <h2 id="contact-titre" className="section-title">
        {t.contact.title}
      </h2>
      <p className="mt-4 max-w-[34rem] text-lg">{t.contact.text}</p>

      <a href={`mailto:${profile.email}`} className="contact-mail">
        {profile.email}
      </a>

      <ul className="mt-10 grid gap-3 sm:grid-cols-3">
        {contacts.map((contact) => {
          const Icon = contact.icon;
          return (
            <li key={contact.label}>
              <a
                href={contact.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-ink/25 bg-ground/85 p-5 transition-colors hover:border-ink"
              >
                <Icon aria-hidden="true" className="shrink-0 text-3xl" />
                <span>
                  <span className="block font-semibold">{contact.label}</span>
                  <span className="block text-ink/85">{contact.value}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
