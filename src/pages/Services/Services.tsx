import Button from '../../components/Button/Button'
import FinalCta from '../../components/FinalCta/FinalCta'
import PageHeader from '../../components/PageHeader/PageHeader'
import PageMeta from '../../components/PageMeta/PageMeta'
import { BOOKING_URL, services } from '../../content/site'
import './Services.css'

function Services() {
  return (
    <>
      <PageMeta
        title="Chiropractic Services & Pricing | Kör Body"
        description="Initial, follow-up, and prenatal and postpartum chiropractic visits at Kör Body in Fountain Valley, CA. One-on-one, private-pay care."
      />
      <PageHeader
        eyebrow="Services & pricing"
        title="Your body isn’t a checklist. Your care shouldn’t be one either."
      >
        <p>
          Each appointment is one-on-one and tailored to your history, goals and assessment.
          We&rsquo;ll talk through your options together and choose care that makes sense for you.
        </p>
      </PageHeader>

      <section className="section section--sand">
        <div className="services-list">
          {services.map((service) => (
            <article key={service.name} className="service-card">
              <h2 className="service-card__name">{service.name}</h2>
              <p className="service-card__text">{service.description}</p>
              <dl className="service-card__facts">
                <div>
                  <dt>Duration</dt>
                  <dd>{service.duration}</dd>
                </div>
                <div>
                  <dt>Investment</dt>
                  <dd>{service.investment}</dd>
                </div>
              </dl>
              <div>
                <Button to={BOOKING_URL} variant="outline">
                  {service.cta}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="split split--top">
          <div>
            <p className="eyebrow">Payment</p>
            <h2 className="heading heading--sm">A private-pay practice.</h2>
          </div>
          <div className="prose prose--lead">
            <p>
              Kör Body is a private-pay practice. [Confirm accepted payment methods and any
              receipt/superbill process before publishing.]
            </p>
          </div>
        </div>
      </section>

      <FinalCta>
        <p>You don&rsquo;t need to know exactly what&rsquo;s wrong before reaching out.</p>
        <p>We&rsquo;ll start together.</p>
      </FinalCta>
    </>
  )
}

export default Services
