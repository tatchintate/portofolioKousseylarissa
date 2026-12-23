import { profile } from "../data/index.js";

const LINKS = [
  { href: "#projets", label: "Projets", section: "projets" },
  { href: "#parcours", label: "Parcours", section: "parcours" },
  { href: "#contact", label: "Contact", section: "contact" },
];

export default function Navbar({ section }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3">
      <nav
        aria-label="Navigation principale"
        className="flex w-full max-w-[84rem] items-center justify-between rounded-full bg-night/90 py-1.5 pr-1.5 pl-5 text-blush backdrop-blur-md"
      >
        <a href="#accueil" className="py-2 font-semibold">
          {profile.name}
          <span className="hidden sm:inline"> {profile.lastname}</span>
        </a>

        <ul className="flex">
          {LINKS.map((link) => {
            const current = section === link.section;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={current ? "true" : undefined}
                  className={`block rounded-full px-3 py-2 transition-colors sm:px-5 ${
                    current ? "bg-blush text-night" : "hover:bg-blush/15"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
