import { serviceCta, services } from '../../data/services'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function Services() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="05"
            label="Services"
            id="services-title"
            title={
              <>
                From first build to <em className="serif">lasting growth.</em>
              </>
            }
            description="A focused set of services for people who need a website built well — and the visibility strategy to match."
          />
        </Reveal>

        <div className="services__grid">
          {services.map((service, index) => (
            <Reveal
              as="article"
              className={`service-card${service.featured ? ' service-card--featured' : ''}`}
              key={service.id}
              delay={index * 70}
            >
              <div className="service-card__top">
                <span className="service-card__number">{service.number}</span>
                <span className="service-card__icon" aria-hidden="true">
                  <Icon name={service.icon} size={21} />
                </span>
              </div>

              <h3>{service.title}</h3>
              <p className="service-card__description">{service.description}</p>

              <ul className="service-card__list">
                {service.deliverables.map((deliverable) => (
                  <li key={deliverable}>
                    <Icon name="check" size={14} />
                    {deliverable}
                  </li>
                ))}
              </ul>

              {service.featured ? (
                <div className="service-card__flow" aria-hidden="true">
                  <span>Build</span>
                  <i />
                  <span>Optimise</span>
                  <i />
                  <span>Grow</span>
                </div>
              ) : null}

              <a
                href="#contact"
                className="service-card__link"
                aria-label={`Discuss ${service.title}`}
              >
                Discuss this service
                <Icon name="arrow-up-right" size={16} />
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="services__cta" delay={100}>
          <div className="services__cta-copy">
            <span className="services__cta-icon" aria-hidden="true">
              <Icon name="sparkles" size={19} />
            </span>
            <div>
              <h3>{serviceCta.title}</h3>
              <p>{serviceCta.description}</p>
            </div>
          </div>
          <Button href={serviceCta.href} variant="secondary" icon="arrow-right">
            {serviceCta.label}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
