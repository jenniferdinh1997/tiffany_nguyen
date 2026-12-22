import { useState } from 'react'
import './NewsletterSignup.css'

// TODO: connect to an email service (e.g. Mailchimp, Flodesk) so sign-ups are saved.
function NewsletterSignup() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="newsletter">
      <p className="newsletter__eyebrow">A free gift</p>
      <h2 className="newsletter__title">
        Too hot to be this <em>stiff.</em>
      </h2>

      <div className="envelope" aria-hidden="true">
        <div className="envelope__back" />
        <div className="envelope__card">
          <span className="envelope__card-script">3-minute</span>
          <span className="envelope__card-mono">RESET</span>
        </div>
        <div className="envelope__front">Kör</div>
      </div>

      <p className="newsletter__text">
        Spend your day working over clients or at a laptop? Get my free 3-Minute Neck &amp;
        Shoulder Reset: simple movement breaks for everyday stiffness.
      </p>

      <form
        className="newsletter__form"
        onSubmit={(e) => {
          e.preventDefault()
          setSubmitted(true)
        }}
      >
        <label className="visually-hidden" htmlFor="newsletter-email">
          Your email
        </label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          placeholder="Your email"
          required
          autoComplete="email"
        />
        <button type="submit" className="button">
          Get the free reset
        </button>
      </form>
      <p className="newsletter__consent">
        Sign up for movement tips, studio updates and occasional offers. [Add approved consent and
        privacy language.]
      </p>
      {submitted && (
        <p className="newsletter__status" role="status">
          Sign-ups aren&rsquo;t connected yet. This form is a preview.
        </p>
      )}
    </section>
  )
}

export default NewsletterSignup
