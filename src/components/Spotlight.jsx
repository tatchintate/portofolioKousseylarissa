/** Cercle de lumière fixe, derrière tout le contenu. Il glisse d'une scène à l'autre. */
export default function Spotlight({ theme }) {
  return (
    <div
      aria-hidden="true"
      className="spotlight-room"
      style={{
        "--night": theme.night,
        "--light": theme.light,
        "--x": theme.x,
        "--y": theme.y,
        "--size": theme.size,
      }}
    >
      <div className="drift">
        <div className="spotlight" />
      </div>
    </div>
  );
}
