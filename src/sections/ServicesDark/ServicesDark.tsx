import Button from '../../components/Button/Button'
import { BOOKING_URL, BOOK_LABEL, modalities } from '../../content/site'
import './ServicesDark.css'

// Preview of the care approaches. They are parts of one individualized plan, not separate appointments.
function ServicesDark() {
  return (
    <section className="services-dark">
      <header className="services-dark__header">
        <p className="services-dark__eyebrow">Our care</p>
        <h2 className="services-dark__title">A whole-body approach to chiropractic care</h2>
        <p className="services-dark__intro">
          Your treatment may incorporate a combination of the following approaches based on your
          assessment, preferences and goals.
        </p>
      </header>

      <ul className="services-dark__grid">
        {modalities.map((item) => (
          <li key={item.name} className="services-dark__item">
            <h3 className="services-dark__name">{item.name}</h3>
            <p className="services-dark__body">{item.text}</p>
            {item.benefits && (
              <ul className="services-dark__benefits">
                {item.benefits.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>

      <div className="services-dark__more">
        <Button to="/our-care" variant="ghost">
          Explore Our Care
        </Button>
        <Button to={BOOKING_URL} variant="light">
          {BOOK_LABEL}
        </Button>
      </div>
    </section>
  )
}

export default ServicesDark
