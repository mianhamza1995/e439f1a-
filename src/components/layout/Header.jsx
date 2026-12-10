import { useEffect, useRef, useState } from 'react'
import { site } from '../../data/site'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import Icon from '../ui/Icon'
import SocialLinks from '../ui/SocialLinks'

const navIds = site.nav.map((item) => item.href.replace('#', ''))

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useScrollSpy(navIds)
  const menuRef = useRef(null)
  const toggleRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        window.setTimeout(() => toggleRef.current?.focus(), 0)
        return
      }

      if (event.key !== 'Tab' || !menuRef.current) return

      const focusable = Array.from(
        menuRef.current.querySelectorAll('a[href], button:not([disabled])'),
      ).filter((element) => element.getClientRects().length > 0)

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable.at(-1)

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  const closeMenu = () => {
    setMenuOpen(false)
    window.setTimeout(() => toggleRef.current?.focus({ preventScroll: true }), 0)
  }

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container site-header__inner">
          <a className="brand" href="#top" aria-label="Hamza Waseem — back to top">
            <span className="brand__mark" aria-hidden="true">
              HW<span>.</span>
            </span>
            <span className="brand__text">
              <span className="brand__name">Hamza Waseem</span>
              <span className="brand__role">Web developer &amp; marketer</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <ul>
              {site.nav.map((item) => {
                const id = item.href.replace('#', '')
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={`nav-link${activeId === id ? ' is-active' : ''}`}
                      aria-current={activeId === id ? 'location' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="site-header__actions">
            <a className="header-cta" href="#contact">
              <span>Let’s talk</span>
              <Icon name="arrow-up-right" size={16} />
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label="Open navigation menu"
            >
              <span className="menu-toggle__lines" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          className="mobile-menu"
          id="mobile-navigation"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="container mobile-menu__header">
            <a className="brand" href="#top" onClick={closeMenu} aria-label="Hamza Waseem — back to top">
              <span className="brand__mark" aria-hidden="true">
                HW<span>.</span>
              </span>
              <span className="brand__text">
                <span className="brand__name">Hamza Waseem</span>
                <span className="brand__role">Web developer &amp; marketer</span>
              </span>
            </a>
            <button
              ref={closeRef}
              type="button"
              className="menu-close"
              onClick={closeMenu}
              aria-label="Close navigation menu"
            >
              <Icon name="close" size={22} />
            </button>
          </div>

          <div className="container mobile-menu__body">
            <nav aria-label="Mobile navigation">
              <ul className="mobile-nav-list">
                {site.nav.map((item, index) => {
                  const id = item.href.replace('#', '')
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className={activeId === id ? 'is-active' : ''}
                        onClick={closeMenu}
                        aria-current={activeId === id ? 'location' : undefined}
                      >
                        <span className="mobile-nav-list__index">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{item.label}</span>
                        <Icon name="arrow-up-right" size={22} />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="mobile-menu__footer">
              <div>
                <p className="mobile-menu__eyebrow">Start a conversation</p>
                <a href={`mailto:${site.email}`} className="mobile-menu__email">
                  {site.email}
                </a>
              </div>
              <SocialLinks />
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
