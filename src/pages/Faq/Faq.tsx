import Button from '../../components/Button/Button'
import FaqList from '../../components/FaqList/FaqList'
import FinalCta from '../../components/FinalCta/FinalCta'
import PageHeader from '../../components/PageHeader/PageHeader'
import PageMeta from '../../components/PageMeta/PageMeta'
import { BOOKING_URL, faqs } from '../../content/site'
import './Faq.css'

function Faq() {
  return (
    <>
      <PageMeta
        title="Who I Help & FAQ | Kör Body"
        description="Who Kör Body helps and answers to common questions about chiropractic care, first visits, insurance and scheduling in Fountain Valley, CA."
      />
      <PageHeader eyebrow="Who I help" title="You’re in the right place if…">
        <p>
          You&rsquo;re dealing with everyday back or neck discomfort, shoulder or hip concerns,
          muscle tension, stiffness, limited movement, or returning to activity. I also welcome
          people seeking individualized prenatal and postpartum care.
        </p>
        <p>
          Not every concern is appropriate for chiropractic treatment; assessment helps guide our
          next steps.
        </p>
      </PageHeader>

      <section className="section section--sand">
        <div className="split split--top">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 className="heading">Questions, answered.</h2>
            <Button to={BOOKING_URL}>Book online</Button>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>

      <FinalCta>
        <p>You don&rsquo;t need to know exactly what&rsquo;s wrong before reaching out.</p>
        <p>We&rsquo;ll start together.</p>
      </FinalCta>
    </>
  )
}

export default Faq
