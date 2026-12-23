import Button from '../../components/Button/Button'
import FinalCta from '../../components/FinalCta/FinalCta'
import PageHeader from '../../components/PageHeader/PageHeader'
import PageMeta from '../../components/PageMeta/PageMeta'
import Photo from '../../components/Photo/Photo'
import { BOOKING_URL, BOOK_LABEL, audiences, careSteps, conditions, modalities } from '../../content/site'
import './OurCare.css'

function OurCare() {
  return (
    <>
      <PageMeta
        title="Our Care | Kör Body Chiropractic & Wellness"
        description="Whole-body chiropractic care in Fountain Valley, CA: adjustments, soft tissue therapy, cupping, mobility and corrective exercises, kinesiology taping and prenatal care."
      />
      <PageHeader eyebrow="Our care" title="A whole-body approach to chiropractic care">
        <p>
          Your treatment may incorporate a combination of the following approaches based on your
          assessment, preferences and goals. Each one is part of a single, individualized plan,
          never a separate appointment you have to choose.
        </p>
      </PageHeader>

      <section className="section section--sand">
        <div className="modalities">
          {modalities.map((item) => (
            <article key={item.name} className="modality">
              <Photo
                src={item.photo?.src}
                alt={item.photo?.alt}
                position={item.photo?.position}
                label={`Photo: ${item.name}`}
                className="modality__photo"
              />
              <h2 className="modality__name">
                {item.name}
                {item.note && <span className="modality__note"> {item.note}</span>}
              </h2>
              <p className="modality__text">{item.text}</p>
              {item.benefits && (
                <ul className="modality__benefits">
                  {item.benefits.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="split split--top">
          <div>
            <p className="eyebrow">Who we care for</p>
            <h2 className="heading">Care for every chapter of life</h2>
            <p className="prose prose--lead">
              You don&rsquo;t have to be an athlete to prioritize your physical well-being. Whether
              you&rsquo;re spending long hours behind a desk, caring for others, building your
              career, growing your family or making time for activities you love, your body
              deserves care and attention.
            </p>
          </div>
          <div>
            <p className="our-care__list-intro">
              Kör Body welcomes people from all walks of life, including:
            </p>
            <ul className="check-list our-care__list">
              {audiences.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="our-care__closing">
              Whatever chapter of life you&rsquo;re in, we&rsquo;re here to meet you where you are.
            </p>
          </div>
        </div>

        <div className="treat">
          <p className="eyebrow">What we treat</p>
          <h3 className="treat__title">Common concerns</h3>
          {/* Sliding ticker: the list runs twice so the loop is seamless. The copy is hidden from screen readers. */}
          <div className="treat__ticker">
            <div className="treat__track">
              <ul className="treat__list">
                {conditions.map((item) => (
                  <li key={item} className="treat__item">
                    {item}
                  </li>
                ))}
              </ul>
              <ul className="treat__list treat__list--copy" aria-hidden="true">
                {conditions.map((item) => (
                  <li key={item} className="treat__item">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--blush">
        <p className="eyebrow">Your experience</p>
        <h2 className="heading">Care that takes the time to understand you</h2>
        <p className="prose prose--lead">
          No two bodies are the same. Our one-on-one appointments are designed to give you time,
          attention and individualized care.
        </p>
        <ol className="experience">
          {careSteps.map((step) => (
            <li key={step.name} className="experience__item">
              <h3 className="experience__name">{step.name}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="our-care__actions">
          <Button to={BOOKING_URL}>{BOOK_LABEL}</Button>
          <Button to="/new-patients" variant="outline">
            New Patient Information
          </Button>
        </div>
      </section>

      <FinalCta>
        <p>
          Whether you&rsquo;re experiencing discomfort, navigating changes in your body or looking
          for a more intentional approach to care, we&rsquo;re here to support you.
        </p>
      </FinalCta>
    </>
  )
}

export default OurCare
