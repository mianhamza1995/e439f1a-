import { useState } from 'react'
import { site } from '../../data/site'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'

const initialForm = {
  name: '',
  email: '',
  service: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.service) {
    errors.service = 'Please choose a service.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please add a short message.'
  } else if (values.message.trim().length < 20) {
    errors.message = 'Please add a little more detail — at least 20 characters.'
  }

  return errors
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', message: '' })
  const [copied, setCopied] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))

    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current }
        delete next[name]
        return next
      })
    }

    if (status.message) setStatus({ type: '', message: '' })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validation = validateForm(form)
    setErrors(validation)

    if (Object.keys(validation).length > 0) {
      setStatus({ type: 'error', message: 'Please check the highlighted fields and try again.' })
      const firstInvalid = Object.keys(validation)[0]
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    const subject = encodeURIComponent(`Project enquiry from ${form.name.trim()}`)
    const body = encodeURIComponent(
      [
        `Name: ${form.name.trim()}`,
        `Email: ${form.email.trim()}`,
        `Service: ${form.service}`,
        '',
        form.message.trim(),
      ].join('\n'),
    )

    setStatus({
      type: 'success',
      message: 'Your email app should open with the message ready to send. Thank you.',
    })
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact__panel">
          <div className="contact__glow" aria-hidden="true" />
          <div className="contact__grid-pattern" aria-hidden="true" />

          <div className="contact__intro">
            <p className="contact__kicker">
              <span>07</span>
              Contact
            </p>
            <h2 id="contact-title">
              Have a project in <em className="serif">mind?</em>
            </h2>
            <p className="contact__description">
              Tell me what you’re building, what isn’t working, or where you want to grow. I’ll
              reply by email and we can work out the right next step.
            </p>

            <div className="contact__email-block">
              <span className="contact__label">Prefer email?</span>
              <div className="contact__email-row">
                <a href={`mailto:${site.email}`} className="contact__email">
                  {site.email}
                </a>
                <button
                  type="button"
                  className="contact__copy"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                >
                  <Icon name={copied ? 'check' : 'copy'} size={15} />
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <ul className="contact__links" aria-label="Contact and social profiles">
              <li>
                <a href={`mailto:${site.email}`}>
                  <span className="contact__link-icon" aria-hidden="true">
                    <Icon name="mail" size={18} />
                  </span>
                  <span className="contact__link-copy">
                    <span className="contact__link-label">Email</span>
                    <span className="contact__link-value">{site.email}</span>
                  </span>
                  <Icon name="arrow-up-right" size={16} className="contact__link-arrow" />
                </a>
              </li>
              <li>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                  <span className="contact__link-icon" aria-hidden="true">
                    <Icon name="linkedin" size={18} />
                  </span>
                  <span className="contact__link-copy">
                    <span className="contact__link-label">LinkedIn</span>
                    <span className="contact__link-value">Professional profile</span>
                  </span>
                  <Icon name="arrow-up-right" size={16} className="contact__link-arrow" />
                </a>
              </li>
              <li>
                <a href={site.github} target="_blank" rel="noopener noreferrer">
                  <span className="contact__link-icon" aria-hidden="true">
                    <Icon name="github" size={18} />
                  </span>
                  <span className="contact__link-copy">
                    <span className="contact__link-label">GitHub</span>
                    <span className="contact__link-value">Code and experiments</span>
                  </span>
                  <Icon name="arrow-up-right" size={16} className="contact__link-arrow" />
                </a>
              </li>
            </ul>
          </div>

          <div className="contact__form-wrap">
            <div className="contact__form-heading">
              <span className="mono-label">Project enquiry</span>
              <span className="contact__form-index" aria-hidden="true">
                01 / 01
              </span>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name">
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    placeholder="Your name"
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {errors.name ? (
                    <span className="field-error" id="contact-name-error">
                      {errors.name}
                    </span>
                  ) : null}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@company.com"
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {errors.email ? (
                    <span className="field-error" id="contact-email-error">
                      {errors.email}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-service">What can I help with?</label>
                <div className="select-wrap">
                  <select
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'contact-service-error' : undefined}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {site.projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <Icon name="arrow-down" size={15} className="select-icon" />
                </div>
                {errors.service ? (
                  <span className="field-error" id="contact-service-error">
                    {errors.service}
                  </span>
                ) : null}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="A little about your project, goals and timeline…"
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message ? (
                  <span className="field-error" id="contact-message-error">
                    {errors.message}
                  </span>
                ) : null}
              </div>

              <Button type="submit" variant="primary" icon="send" className="contact-form__submit">
                Send message
              </Button>

              <p className="contact-form__note">
                This form opens your email app with a pre-filled message. No message is stored on
                this website.
              </p>

              <div
                className={`form-status${status.type ? ` is-${status.type}` : ''}`}
                role="status"
                aria-live="polite"
              >
                {status.message ? (
                  <>
                    <Icon name={status.type === 'success' ? 'check' : 'info'} size={16} />
                    <span>{status.message}</span>
                  </>
                ) : null}
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
