export default function ProjectLinks({ project, compact = false }) {
  const size = compact ? "button-small" : "";
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={project.demoUrl}
        target="_blank"
        rel="noreferrer"
        className={`button button-full ${size}`}
      >
        Voir le site<span className="sr-only"> {project.title}</span>
      </a>
      {project.codeUrl && (
        <a
          href={project.codeUrl}
          target="_blank"
          rel="noreferrer"
          className={`button button-line ${size}`}
        >
          Lire le code<span className="sr-only"> de {project.title}</span>
        </a>
      )}
    </div>
  );
}
