import { site } from '../../data/site'
import Icon from './Icon'

export default function SocialLinks({ className = '', showLabels = false }) {
  return (
    <ul className={`social-links${className ? ` ${className}` : ''}`} aria-label="Professional profiles">
      {site.socials.map((social) => (
        <li key={social.label}>
          <a
            href={social.href}
            className="social-link"
            aria-label={social.label}
            title={social.label}
            {...(social.external
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
          >
            <Icon name={social.icon} size={18} />
            {showLabels ? <span>{social.label}</span> : null}
          </a>
        </li>
      ))}
    </ul>
  )
}
