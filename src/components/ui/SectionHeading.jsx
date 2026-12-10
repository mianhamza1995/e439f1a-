export default function SectionHeading({ index, label, title, description, id, className = '' }) {
  return (
    <div className={`section-heading${className ? ` ${className}` : ''}`}>
      <div className="section-heading__meta">
        <span className="section-heading__index">{index}</span>
        <span className="section-heading__label">{label}</span>
      </div>
      <div className="section-heading__body">
        <h2 className="section-heading__title" id={id}>
          {title}
        </h2>
        {description ? <p className="section-heading__description">{description}</p> : null}
      </div>
    </div>
  )
}
