import { usePreferences } from "../context/preferences.js";

/** Cercle de lumière fixe, derrière tout le contenu. Il glisse d'une scène à l'autre. */
export default function Spotlight({ theme }) {
  const { mode } = usePreferences();
  return (
    <div
      aria-hidden="true"
      className="spotlight-room"
      style={{
        "--room": mode === "dark" ? theme.night : theme.day,
        "--light": theme.light,
        "--x": theme.x,
        "--y": theme.y,
        "--size": theme.size,
        // Intensité : 0.6 derrière une image, moins sous du texte, 0 pour le masquer.
        "--glow": theme.glow ?? 0.6,
      }}
    >
      <div className="drift">
        <div className="spotlight" />
      </div>
    </div>
  );
}
