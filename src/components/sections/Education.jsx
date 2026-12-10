import { education } from '../../data/education'
import { site } from '../../data/site'
import ContentNote from '../ui/ContentNote'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function Education() {
  return (
    <section id="education" className="section education" aria-labelledby="education-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="06"
            label="Education"
            id="education-title"
            title={
              <>
                A foundation built on <em className="serif">curiosity.</em>
              </>
            }
            description="Academic qualifications and professional development deserve accurate, specific detail. This section is structured and ready for verified information."
          />
        </Reveal>

        {site.showContentNotices ? (
          <Reveal delay={60}>
            <ContentNote>
              Add your real qualifications, institutions and dates in{' '}
              <code>src/data/education.js</code>. No academic credentials have been invented.
            </ContentNote>
          </Reveal>
        ) : null}

        <div className="education__layout">
          <Reveal className="education__intro">
            <p className="education__lead">
              Learning is part of the process — formal study, certifications, and the steady work
              of staying useful in a fast-moving field.
            </p>
            <p>
              This space is reserved for the academic and professional milestones that shaped the
              way I build and think about digital work.
            </p>

            <div className="education__aside-note">
              <span className="education__aside-icon" aria-hidden="true">
                <Icon name="sparkles" size={18} />
              </span>
              <p>Replace the sample entries with verified qualifications before publishing.</p>
            </div>

            <div className="education__signature">
              <span className="serif">Stay curious.</span>
              <span>Keep building.</span>
            </div>
          </Reveal>

          <div className="education__list">
            {education.map((item, index) => (
              <Reveal
                as="article"
                className="education-card"
                key={item.id}
                delay={index * 90}
              >
                <div className="education-card__top">
                  <span className="education-card__type">{item.type}</span>
                  <span className="education-card__period">{item.period}</span>
                </div>

                <div className="education-card__heading">
                  <h3>{item.qualification}</h3>
                  {item.placeholder ? (
                    <span className="tag tag--placeholder">Placeholder</span>
                  ) : null}
                </div>
                <p className="education-card__institution">{item.institution}</p>
                <p className="education-card__description">{item.description}</p>

                <span className="education-card__mark" aria-hidden="true">
                  <Icon name="arrow-up-right" size={18} />
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
