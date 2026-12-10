import Icon from './Icon'

export default function Button({
  children,
  href,
  variant = 'primary',
  icon = 'arrow-up-right',
  className = '',
  type = 'button',
  ...props
}) {
  const classes = `btn btn--${variant}${className ? ` ${className}` : ''}`
  const content = (
    <>
      <span className="btn__label">{children}</span>
      {icon ? (
        <span className="btn__icon" aria-hidden="true">
          <Icon name={icon} size={18} />
        </span>
      ) : null}
    </>
  )

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  )
}
