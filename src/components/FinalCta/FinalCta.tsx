import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { BOOKING_URL } from '../../content/site'
import Button from '../Button/Button'
import './FinalCta.css'

// Closing booking section: frosted card over a photo.
interface FinalCtaProps {
  title?: string
  buttonLabel?: string
  children: ReactNode
}

function FinalCta({
  title = 'Your next chapter starts with you',
  buttonLabel = 'Book Your Kör Body Experience',
  children,
}: FinalCtaProps) {
  return (
    <section id="book" className="final-cta">
      <div className="final-cta__frame">
        <div className="final-cta__card">
          <h2 className="final-cta__title">{title}</h2>
          <div className="final-cta__body">{children}</div>
          <Button to={BOOKING_URL} variant="ghost">
            {buttonLabel}
          </Button>
          <p className="final-cta__alt">
            Have a question first?{' '}
            <Link to="/contact#question" className="text-link">
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}

export default FinalCta
