import Button from '../../components/Button/Button'
import FaqList from '../../components/FaqList/FaqList'
import FinalCta from '../../components/FinalCta/FinalCta'
import PageHeader from '../../components/PageHeader/PageHeader'
import PageMeta from '../../components/PageMeta/PageMeta'
import StepList from '../../components/StepList/StepList'
import { BOOKING_URL, BOOK_LABEL, careSteps, faqs } from '../../content/site'
import './NewPatients.css'

// Only confirmed details belong on this page. Pricing, visit lengths and policies are added once confirmed.
function NewPatients() {
  return (
    <>
      <PageMeta
        title="New Patients | Kör Body Chiropractic & Wellness"
        description="What to expect at your first visit to Kör Body in Fountain Valley, CA, how to prepare, payment information and answers to common questions."
      />
      <PageHeader eyebrow="New patients" title="What to expect at your first visit">
        <p>
          You don&rsquo;t need to have everything figured out to begin prioritizing your physical
          well-being. Our one-on-one appointments are designed to give you time, attention and
          individualized care.
        </p>
      </PageHeader>

      <section className="section section--sand">
        <StepList steps={careSteps} />
      </section>

      <section className="section">
        <div className="new-patients__info">
          <div className="new-patients__block">
            <p className="eyebrow">Preparing for your visit</p>
            <h2 className="heading heading--sm">Come as you are</h2>
            <p className="prose">
              Wear comfortable clothing that allows you to move. If you&rsquo;re unsure which visit
              to select, reach out before booking and we&rsquo;ll help.
            </p>
          </div>
          <div className="new-patients__block">
            <p className="eyebrow">Pricing and payment</p>
            <h2 className="heading heading--sm">A private-pay practice</h2>
            <p className="prose">
              Kör Body is a private-pay practice. [Confirmed visit lengths, pricing and payment
              methods to be added.]
            </p>
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="split split--top">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 className="heading">Questions, answered</h2>
            <Button to={BOOKING_URL}>{BOOK_LABEL}</Button>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>

      <FinalCta>
        <p>Let&rsquo;s discover what your body needs, together.</p>
      </FinalCta>
    </>
  )
}

export default NewPatients
