import { experiences } from '../../data/experience'
import { site } from '../../data/site'
import ContentNote from '../ui/ContentNote'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="03"
            label="Experience"
            id="experience-title"
            title={
              <>
                A clear view of the <em className="serif">work</em> behind the work.
              </>
            }
            description="Employment history, responsibilities and measurable achievements belong here. The structure is ready — the verified details still need to be added."
          />
        </Reveal>

        {site.showContentNotices ? (
          <Reveal delay={60}>
            <ContentNote>
              Replace the example roles, dates, responsibilities and achievements in{' '}
              <code>src/data/experience.js</code> with verified career information before
              publishing.
            </ContentNote>
          </Reveal>
        ) : null}

        <div className="experience__list">
          {experiences.map((item, index) => (
            <Reveal
              as="article"
              className="experience-item"
              key={item.id}
              delay={index * 100}
            >
              <div className="experience-item__rail">
                <span className="experience-item__number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="experience-item__period">{item.period}</span>
                <span className="experience-item__location">
                  <Icon name="map-pin" size={14} />
                  {item.location}
                </span>
              </div>

              <div className="experience-item__main">
                <div className="experience-item__heading">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="experience-item__company">
                      {item.company}
                      {item.placeholder ? (
                        <span className="tag tag--placeholder">Placeholder</span>
                      ) : null}
                    </p>
                  </div>
                  <span className="experience-item__marker" aria-hidden="true">
                    <Icon name="arrow-up-right" size={18} />
                  </span>
                </div>

                <p className="experience-item__summary">{item.summary}</p>

                <div className="experience-item__columns">
                  <div>
                    <h4>Responsibilities</h4>
                    <ul className="experience-item__list">
                      {item.responsibilities.map((responsibility) => (
                        <li key={responsibility}>
                          <span className="list-bullet" aria-hidden="true" />
                          {responsibility}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>Professional achievements</h4>
                    <ul className="experience-item__list experience-item__list--achievements">
                      {item.achievements.map((achievement) => (
                        <li key={achievement}>
                          <Icon name="sparkles" size={14} />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
