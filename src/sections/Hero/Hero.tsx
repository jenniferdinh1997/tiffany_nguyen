import type { CSSProperties } from 'react'
import Button from '../../components/Button/Button'
import Logo from '../../components/Logo/Logo'
import Navbar from '../../components/Navbar/Navbar'
import { BOOKING_URL, BOOK_LABEL } from '../../content/site'
import './Hero.css'

const HERO_IMAGE = '/images/neck-adjustment.webp'

function Hero() {
  return (
    <section className="hero" style={{ '--hero-image': `url(${HERO_IMAGE})` } as CSSProperties}>
      <Navbar overlay />

      <div className="hero__content">
        <h1 className="hero__title">
          <Logo variant="name" tone="light" className="hero__logo" />
          <span className="visually-hidden">Kör Body Chiropractic &amp; Wellness</span>
        </h1>
        <p className="hero__location">Fountain Valley, California</p>
        <p className="hero__tagline">Confidence in your body begins at the core.</p>
        <div className="hero__footer">
          <p className="hero__intro">
            Personalized chiropractic care that brings together hands-on bodywork, core
            rehabilitation, movement and education. By caring for the body as a whole, we help you
            build strength, restore movement and feel more confident in your body.
          </p>
          <div className="hero__actions">
            <Button to={BOOKING_URL} variant="light">
              {BOOK_LABEL}
            </Button>
            <Button to="/our-care" variant="ghost">
              Discover Our Approach
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
