import { site } from '../../data/site'
import { skillGroups } from '../../data/skills'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const principles = [
  {
    number: '01',
    title: 'Built around people',
    description:
      'Clear hierarchy, sensible navigation and content that helps visitors take the next step without second-guessing.',
  },
  {
    number: '02',
    title: 'Fast by default',
    description:
      'Lightweight front-ends, considered assets and clean implementation — because speed is part of the experience.',
  },
  {
    number: '03',
    title: 'Ready to grow',
    description:
      'SEO foundations, Google Business Profile and marketing thinking are considered from the first build, not bolted on later.',
  },
]

export default function About() {
  const skillCount = skillGroups.reduce((total, group) => total + group.skills.length, 0)

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="01"
            label="About"
            id="about-title"
            title={
              <>
                A developer with a <em className="serif">marketer’s</em> mindset.
              </>
            }
            description="I care about how a website looks, how it works, and whether it brings the right people in. That combination of craft and visibility is where I do my best work."
          />
        </Reveal>

        <div className="about__layout">
          <Reveal className="about__copy">
            <p className="about__lead">
              I’m {site.name}, a WordPress and web developer with more than three years of
              experience across website development and digital marketing.
            </p>
            <p>
              My work sits at the intersection of build and growth: responsive websites, carefully
              structured WordPress themes, WooCommerce stores and React interfaces — supported by
              SEO foundations, Google Business Profile optimisation and social media strategy.
            </p>
            <p>
              Whether I’m shaping a new site or improving an existing one, I focus on clear
              structure, fast performance and a journey that makes sense to the person on the other
              side of the screen.
            </p>

            <div className="about__signature">
              <span className="about__signature-mark serif">Hamza.</span>
              <span className="about__signature-role">Developer. Marketer. Problem solver.</span>
            </div>
          </Reveal>

          <Reveal className="about__aside" delay={120}>
            <div className="about__stat-card">
              <div className="about__stat-head">
                <span className="mono-label">Experience</span>
                <span className="about__stat-icon" aria-hidden="true">
                  <Icon name="sparkles" size={18} />
                </span>
              </div>
              <div className="about__stat-number">
                3<span>+</span>
              </div>
              <p className="about__stat-copy">
                Years of hands-on experience building websites and digital experiences.
              </p>
              <div className="about__stat-divider" />
              <ul className="about__stat-list">
                <li>
                  <span>{skillCount}</span> core tools and platforms
                </li>
                <li>
                  <span>01</span> joined-up web + growth workflow
                </li>
              </ul>
            </div>

            <blockquote className="about__quote">
              <Icon name="quote" size={22} />
              <p>Good websites are equal parts craft, clarity and conversion.</p>
            </blockquote>
          </Reveal>
        </div>

        <div className="about__principles">
          {principles.map((principle, index) => (
            <Reveal
              as="article"
              className="principle"
              key={principle.number}
              delay={index * 80}
            >
              <span className="principle__number">{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
