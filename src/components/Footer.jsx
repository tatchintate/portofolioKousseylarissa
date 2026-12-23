import { Link } from "react-router";
import { usePreferences } from "../context/preferences.js";
import { contacts, emailContact, profile, sections } from "../data/index.js";

export default function Footer() {
  const { t } = usePreferences();
  return (
    <footer className="site-footer">
      <div className="page py-12">
        <div className="flex flex-wrap items-start justify-between gap-x-16 gap-y-8">
          <div>
            <p className="font-display text-2xl font-extrabold">
              {profile.name} {profile.lastname}
            </p>
            <p className="mt-1">{t.hero.role}</p>
          </div>

          <nav aria-label={t.footer.sitemap}>
            <ul className="flex flex-wrap gap-x-7 gap-y-2">
              {sections.map((link) => (
                <li key={link.id}>
                  <Link to={`/#${link.id}`} className="footer-link">
                    {t.nav[link.text]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="-m-2 flex gap-1">
            {[emailContact, ...contacts].map((contact) => {
              const Icon = contact.icon;
              return (
                <li key={contact.label}>
                  <a
                    href={contact.href}
                    aria-label={contact.label}
                    target={contact === emailContact ? undefined : "_blank"}
                    rel="noreferrer"
                    className="grid size-11 place-items-center rounded-full text-xl hover:bg-ink/15"
                  >
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-ink/20 pt-6">
          <p>
            {t.footer.credit}, {new Date().getFullYear()}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0 })}
            className="footer-link cursor-pointer"
          >
            {t.footer.top}
          </button>
        </div>
      </div>
    </footer>
  );
}
