import Icon from './Icon'

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <a
        className="project-card__media"
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.liveLabel.toLowerCase()} for ${project.title} (placeholder link)`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          width="1200"
          height="750"
          loading="lazy"
          decoding="async"
        />
        <span className="project-card__overlay" aria-hidden="true">
          <span className="project-card__overlay-icon">
            <Icon name="arrow-up-right" size={20} />
          </span>
        </span>
        <span className="project-card__badge">Concept</span>
      </a>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span>{project.eyebrow}</span>
          <span>{project.year}</span>
        </div>

        <div className="project-card__title-row">
          <h3>{project.title}</h3>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__external"
            aria-label={`Open ${project.liveLabel.toLowerCase()} for ${project.title} (placeholder link)`}
          >
            <Icon name="arrow-up-right" size={19} />
          </a>
        </div>

        <p className="project-card__description">{project.description}</p>

        <div className="project-card__footer">
          <ul className="tag-list" aria-label={`${project.title} technologies and services`}>
            {project.tags.map((tag) => (
              <li className="tag" key={tag}>
                {tag}
              </li>
            ))}
          </ul>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__link"
          >
            {project.liveLabel}
            <Icon name="arrow-up-right" size={15} />
          </a>
        </div>
      </div>
    </article>
  )
}
