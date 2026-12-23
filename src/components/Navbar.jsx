import { useState } from "react";
import { FaBars, FaMoon, FaSun, FaTimes } from "react-icons/fa";
import { Link } from "react-router";
import { usePreferences } from "../context/preferences.js";
import { profile, sections } from "../data/index.js";

export default function Navbar({ section }) {
  const { lang, setLang, mode, toggleMode, t } = usePreferences();
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3"
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
    >
      <nav
        aria-label={t.nav.label}
        className="relative flex w-full max-w-[84rem] items-center justify-between rounded-full bg-ground/90 py-1.5 pr-1.5 pl-5 backdrop-blur-md"
      >
        <Link to="/" className="py-2 font-semibold">
          {profile.name} {profile.lastname}
        </Link>

        <div className="flex items-center gap-1">
          <ul id="menu" className={`nav-links ${open ? "is-open" : ""}`}>
            {sections.map((link) => {
              const current = section === link.id;
              return (
                <li key={link.id}>
                  <Link
                    to={`/#${link.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={current ? "true" : undefined}
                    className={`block rounded-full px-3.5 py-2 whitespace-nowrap transition-colors ${
                      current ? "bg-ink text-ground" : "hover:bg-ink/15"
                    }`}
                  >
                    {t.nav[link.text]}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div role="group" aria-label={t.nav.language} className="flex">
            {["fr", "en"].map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-label={code === "fr" ? "Français" : "English"}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={`min-h-10 min-w-9 cursor-pointer rounded-full uppercase ${
                  lang === code
                    ? "font-bold underline decoration-2 underline-offset-4"
                    : "hover:bg-ink/15"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleMode}
            aria-label={mode === "dark" ? t.nav.toLight : t.nav.toDark}
            className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-ink/15"
          >
            {mode === "dark" ? <FaSun /> : <FaMoon />}
          </button>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? t.nav.close : t.nav.open}
            className="grid size-10 cursor-pointer place-items-center rounded-full bg-ink text-ground xl:hidden"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>
    </header>
  );
}
