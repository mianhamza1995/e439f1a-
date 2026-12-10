import { site } from '../../data/site'
import Icon from '../ui/Icon'
import SocialLinks from '../ui/SocialLinks'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__identity">
            <a className="brand brand--footer" href="#top" aria-label="Hamza Waseem — back to top">
              <span className="brand__mark" aria-hidden="true">
                HW<span>.</span>
              </span>
              <span className="brand__text">
                <span className="brand__name">Hamza Waseem</span>
                <span className="brand__role">WordPress &amp; Web Developer</span>
              </span>
            </a>
            <p>
              WordPress, web development and digital marketing for people who care about the
              details.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <p className="footer-label">Explore</p>
            <ul>
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
              <li>
                <a href="#education">Education</a>
              </li>
            </ul>
          </nav>

          <div className="site-footer__contact">
            <p className="footer-label">Get in touch</p>
            <a href={`mailto:${site.email}`} className="footer-email">
              {site.email}
            </a>
            <SocialLinks />
          </div>
        </div>

        <div className="site-footer__wordmark" aria-hidden="true">
          <span>Hamza</span>
          <span>Waseem</span>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="site-footer__note">{site.footerNote}</p>
          <a href="#top" className="back-to-top">
            Back to top
            <Icon name="arrow-up" size={15} />
          </a>
        </div>
      </div>
    </footer>
  )
}
