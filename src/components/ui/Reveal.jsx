import { useInView } from '../../hooks/useInView'

export default function Reveal({
  as: Component = 'div',
  children,
  delay = 0,
  className = '',
  style,
  ...props
}) {
  const [ref, inView] = useInView()

  return (
    <Component
      ref={ref}
      className={`reveal${inView ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...props}
    >
      {children}
    </Component>
  )
}
