import { skillGroups } from '../../data/skills'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="02"
            label="Technical skills"
            id="skills-title"
            title={
              <>
                The toolkit behind <em className="serif">considered</em> builds.
              </>
            }
            description="A practical stack for building, refining and growing modern websites — from the first layout to the final search result."
          />
        </Reveal>

        <div className="skills__grid">
          {skillGroups.map((group, index) => (
            <Reveal
              as="article"
              className="skill-card"
              key={group.id}
              delay={index * 90}
            >
              <div className="skill-card__top">
                <span className="skill-card__number">{group.number}</span>
                <span className="skill-card__icon" aria-hidden="true">
                  <Icon name={group.icon} size={21} />
                </span>
              </div>

              <h3>{group.title}</h3>
              <p className="skill-card__description">{group.description}</p>

              <ul className="skill-card__list">
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <span className="skill-card__dot" aria-hidden="true" />
                    <span>{skill}</span>
                    <Icon name="arrow-up-right" size={14} className="skill-card__arrow" />
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="skills__footer" delay={120}>
          <span className="skills__footer-mark" aria-hidden="true">
            <Icon name="sparkles" size={17} />
          </span>
          <p>
            Comfortable moving between page builders, custom front-end work and the marketing
            layer that helps a site earn attention.
          </p>
          <a href="#services" className="text-link">
            See how I can help
            <Icon name="arrow-right" size={15} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
