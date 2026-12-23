import { useState } from 'react'
import Button from '../../components/Button/Button'
import FinalCta from '../../components/FinalCta/FinalCta'
import PageMeta from '../../components/PageMeta/PageMeta'
import {
  BOOKING_URL,
  BOOK_LABEL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MAPS_URL,
  OFFICE_ADDRESS,
  OFFICE_EMAIL,
  OFFICE_HOST,
  OFFICE_HOURS,
  OFFICE_PHONE,
  PRACTICE_NAME,
} from '../../content/site'
import './Contact.css'

// TODO: connect the form to an inbox before going live. It only asks for general questions;
// medical details belong in the secure intake.
function Contact() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <>
      <PageMeta
        title="Contact | Kör Body"
        description="Visit Kör Body Chiropractic & Wellness inside Skin & Soul in Fountain Valley, California. Book your experience or ask a question."
      />
      <section className="inquire">
        <p className="inquire__eyebrow">Contact</p>
        <h1 className="inquire__title">Inquire</h1>
        <p className="inquire__text">Have a question? I&rsquo;d love to hear from you.</p>
      </section>

      <section className="section section--sand">
        <div className="split split--top">
          <div>
            <p className="eyebrow">Our space</p>
            <h2 className="heading">A space for intentional care</h2>
          </div>
          <div className="prose prose--lead">
            <p>
              Located within Skin &amp; Soul in Fountain Valley, California, Kör Body offers a
              private, welcoming environment designed for intentional, one-on-one care.
            </p>
            <p>
              Our space brings together the warmth of a wellness studio and the professionalism of a
              chiropractic practice, creating an environment where you can feel comfortable, ask
              questions and focus on yourself.
            </p>
            <p>
              We&rsquo;ve created a space for you to step away from the demands of everyday life and
              reconnect with your body.
            </p>
          </div>
        </div>
      </section>

      <section id="question" className="contact">
        <div className="contact__info">
          <h2 className="contact__title">Not sure which appointment is right for you?</h2>
          <p className="contact__intro">
            Get in touch and I&rsquo;ll help you understand the next step.
          </p>
          <address className="contact__address">
            <strong>{PRACTICE_NAME}</strong>
            <span>{OFFICE_HOST}</span>
            <span>{OFFICE_ADDRESS}</span>
            <span>{OFFICE_HOURS}</span>
            <span>
              {OFFICE_EMAIL} / {OFFICE_PHONE}
            </span>
          </address>
          <div className="contact__actions">
            <Button to={BOOKING_URL} variant="light">
              {BOOK_LABEL}
            </Button>
            <Button to={MAPS_URL ?? '/contact'} variant="ghost">
              Get directions
            </Button>
          </div>
          <a href={INSTAGRAM_URL} className="contact__social" target="_blank" rel="noreferrer">
            @{INSTAGRAM_HANDLE} on Instagram
          </a>
        </div>

        <form
          className="contact__form"
          onSubmit={(e) => {
            e.preventDefault()
            setSubmitted(true)
          }}
        >
          <label>
            First name
            <input name="firstName" required autoComplete="given-name" />
          </label>
          <label>
            Last name
            <input name="lastName" required autoComplete="family-name" />
          </label>
          <label className="contact__full">
            Email
            <input type="email" name="email" required autoComplete="email" />
          </label>
          <label className="contact__full">
            Phone
            <input type="tel" name="phone" autoComplete="tel" />
          </label>
          <label className="contact__full">
            How can I help?
            <textarea name="message" />
          </label>
          <p className="contact__full contact__note">
            Please keep this to general questions. We&rsquo;ll go over your health history
            privately during intake.
          </p>
          <div className="contact__full">
            <button type="submit" className="button button--light">
              Send message
            </button>
          </div>
          {submitted && (
            <p className="contact__full contact__status" role="status">
              This form isn&rsquo;t connected yet. Messages are not being sent.
            </p>
          )}
        </form>
      </section>

      <FinalCta>
        <p>You don&rsquo;t need to know exactly what&rsquo;s wrong before reaching out.</p>
        <p>We&rsquo;ll start together.</p>
      </FinalCta>
    </>
  )
}

export default Contact
