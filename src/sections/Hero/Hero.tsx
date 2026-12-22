import type { CSSProperties } from 'react'
import Button from '../../components/Button/Button'
import Navbar from '../../components/Navbar/Navbar'
import { BOOKING_URL } from '../../content/site'
import './Hero.css'

const HERO_IMAGE = '/images/neck-adjustment.webp'

function Hero() {
  return (
    <section className="hero" style={{ '--hero-image': `url(${HERO_IMAGE})` } as CSSProperties}>
      <Navbar overlay />

      <div className="hero__content">
        <p className="hero__tagline">Movement-based chiropractic care in Fountain Valley, CA</p>
        <h1 className="hero__title">
          Confidence begins
          <br />
          at the core.
        </h1>
        <div className="hero__footer">
          <p className="hero__intro">
            Personalized, one-on-one chiropractic care that goes beyond the adjustment. Hands-on
            treatment, movement and education, built around your body, your goals and your
            everyday life.
          </p>
          <div className="hero__actions">
            <Button to={BOOKING_URL} variant="light">
              Book your first visit
            </Button>
            <Button to="/approach" variant="ghost">
              Explore my approach
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
