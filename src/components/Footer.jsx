import { profile } from "../data/index.js";

export default function Footer() {
  return (
    <footer className="page relative pb-8 text-blush/85">
      Conçu et développé par {profile.name} {profile.lastname}.
    </footer>
  );
}
