import Icon from './Icon'

export default function ContentNote({ children }) {
  return (
    <p className="content-note">
      <span className="content-note__icon" aria-hidden="true">
        <Icon name="info" size={15} />
      </span>
      <span>
        <strong>Placeholder content.</strong> {children}
      </span>
    </p>
  )
}
