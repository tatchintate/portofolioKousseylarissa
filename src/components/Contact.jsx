import { contacts, profile } from "../data/index.js";

export default function Contact() {
  return (
    <section
      id="contact"
      data-stage="contact"
      aria-labelledby="contact-titre"
      className="page flex min-h-svh flex-col justify-center pt-28 pb-16"
    >
      <h2 id="contact-titre" className="section-title">
        Parlons de votre projet
      </h2>
      <p className="mt-5 max-w-[34rem] text-lg md:text-xl">
        Une mission, un poste ou une idée à cadrer&nbsp;: écrivez-moi, en français ou
        en anglais.
      </p>

      <a href={`mailto:${profile.email}`} className="contact-mail">
        {profile.email}
      </a>

      <ul className="mt-12 grid gap-3 sm:grid-cols-3">
        {contacts.map((contact) => {
          const Icon = contact.icon;
          return (
            <li key={contact.label}>
              <a
                href={contact.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-night/70 p-5 transition-colors hover:bg-night"
              >
                <Icon aria-hidden="true" className="shrink-0 text-3xl" />
                <span>
                  <span className="block font-semibold">{contact.label}</span>
                  <span className="block text-blush/85">{contact.value}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
