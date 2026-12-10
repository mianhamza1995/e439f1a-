import { site } from '../../data/site'
import { skillMarquee } from '../../data/skills'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SocialLinks from '../ui/SocialLinks'

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__atmosphere" aria-hidden="true">
        <span className="hero__orb hero__orb--one" />
        <span className="hero__orb hero__orb--two" />
        <span className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <Reveal className="hero__eyebrow">
            <span className="status-dot" aria-hidden="true" />
            <span>Portfolio 2026</span>
            <span className="hero__eyebrow-slash" aria-hidden="true">
              /
            </span>
            <span>Web + growth</span>
          </Reveal>

          <Reveal as="h1" className="hero__heading" id="hero-title" delay={80}>
            <span className="hero__name">
              <span className="hero__name-line">{site.firstName}</span>
              <span className="hero__name-line hero__name-line--accent">
                <em>{site.lastName}</em>
              </span>
            </span>
            <span className="hero__role">
              WordPress &amp; Web Developer
              <span className="hero__role-divider" aria-hidden="true">
                |
              </span>
              Digital Marketing Professional
            </span>
          </Reveal>

          <Reveal delay={150}>
            <p className="hero__statement">{site.heroStatement}</p>
            <p className="hero__description">{site.heroDescription}</p>
          </Reveal>

          <Reveal className="hero__actions" delay={220}>
            <Button href="#contact" variant="primary" icon="arrow-up-right">
              Contact Me
            </Button>
            <Button href="#projects" variant="secondary" icon="arrow-down">
              View Portfolio
            </Button>
          </Reveal>

          <Reveal className="hero__socials" delay={280}>
            <span className="hero__socials-label">Find me online</span>
            <span className="hero__socials-line" aria-hidden="true" />
            <SocialLinks />
          </Reveal>
        </div>

        <Reveal className="hero__visual" delay={180}>
          <div className="hero__orbit" aria-hidden="true">
            <span className="hero__orbit-dot" />
          </div>

          <div className="hero-card">
            <div className="hero-card__top">
              <span className="hero-card__top-label">
                <span className="status-dot status-dot--small" aria-hidden="true" />
                Portfolio / 2026
              </span>
              <span className="hero-card__top-index">HW — 01</span>
            </div>

            <div className="hero-card__monogram" aria-hidden="true">
              <span>H</span>
              <span>W</span>
              <span className="hero-card__monogram-dot" />
            </div>

            <div className="hero-card__meta">
              <span>WordPress</span>
              <span>React</span>
              <span>SEO</span>
              <span>Growth</span>
            </div>

            <div className="hero-card__footer">
              <span>Developer &amp; marketer</span>
              <a href="#about" className="hero-card__arrow" aria-label="Learn more about Hamza">
                <Icon name="arrow-down" size={20} />
              </a>
            </div>
          </div>

          <span className="hero-chip hero-chip--wp">
            <span className="hero-chip__mark">W</span>
            WordPress
          </span>
          <span className="hero-chip hero-chip--react">
            <span className="hero-chip__mark">R</span>
            React
          </span>
          <span className="hero-chip hero-chip--seo">
            <Icon name="search" size={14} />
            SEO-first
          </span>

          <span className="hero__years" aria-hidden="true">
            <strong>3+</strong>
            <span>years</span>
          </span>
        </Reveal>
      </div>

      <div className="container hero__meta-wrap">
        <div className="hero__meta">
          <div className="hero__meta-item">
            <strong>3+</strong>
            <span>Years of experience across web and marketing</span>
          </div>
          <div className="hero__meta-item">
            <strong>WordPress + React</strong>
            <span>Flexible builds for content and product</span>
          </div>
          <div className="hero__meta-item">
            <strong>SEO + growth</strong>
            <span>Designed to be found, not just admired</span>
          </div>
        </div>

        <div className="hero__marquee" aria-hidden="true">
          <div className="hero__marquee-track">
            {[...skillMarquee, ...skillMarquee].map((skill, index) => (
              <span key={`${skill}-${index}`}>
                {skill}
                <i>✦</i>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
