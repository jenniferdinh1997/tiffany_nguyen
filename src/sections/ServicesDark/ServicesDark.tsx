import Button from '../../components/Button/Button'
import { services } from '../../content/site'
import './ServicesDark.css'

// Service preview on the home page. Full details and pricing live on the Services page.
function ServicesDark() {
  return (
    <section className="services-dark">
      <header className="services-dark__header">
        <p className="services-dark__eyebrow">Services</p>
        <h2 className="services-dark__title">Care designed around you.</h2>
      </header>

      {services.map((service) => (
        <article key={service.name} className="services-dark__row">
          <h3 className="services-dark__name">{service.name}</h3>
          <p className="services-dark__body">{service.summary}</p>
        </article>
      ))}

      <div className="services-dark__more">
        <Button to="/services" variant="ghost">
          Explore services &amp; pricing
        </Button>
      </div>
    </section>
  )
}

export default ServicesDark
