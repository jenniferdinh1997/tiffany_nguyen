import Button from '../../components/Button/Button'
import FinalCta from '../../components/FinalCta/FinalCta'
import PageHeader from '../../components/PageHeader/PageHeader'
import PageMeta from '../../components/PageMeta/PageMeta'
import Photo from '../../components/Photo/Photo'
import './Approach.css'

// Techniques are possibilities, not promised parts of every visit.
const techniques = [
  {
    title: 'Chiropractic adjustments & mobilization',
    text: 'Hands-on approaches to joints, tailored to your presentation and preferences. Not every appointment requires an adjustment.',
    photo: { src: '/images/neck-adjustment.webp', alt: 'Dr. Tiffany adjusting a patient’s neck' },
  },
  {
    title: 'Soft tissue therapy',
    text: 'Manual therapy and muscle release techniques focused on areas of tension or discomfort as appropriate.',
    photo: { src: '/images/low-back-adjustment.webp', alt: 'Hands-on soft tissue work on the lower back' },
  },
  {
    title: 'Cupping & muscle scraping',
    text: 'Additional hands-on techniques that may be incorporated as part of your individualized care. I’ll explain the approach and discuss your comfort before getting started.',
    photo: { src: '/images/cupping.webp', alt: 'Cupping therapy on a patient’s lower back' },
  },
  {
    title: 'Mobility & strengthening',
    text: 'Movement-based strategies and personalized exercises, when appropriate, to help you work toward your goals inside and outside the treatment room.',
    photo: {
      src: '/images/dr-tiffany-cupping-stretch.webp',
      alt: 'Dr. Tiffany guiding a patient through a stretch',
    },
  },
  {
    title: 'KT taping',
    text: 'May be used when appropriate as part of your care plan; we’ll discuss whether it is relevant for you.',
  },
]

function Approach() {
  return (
    <>
      <PageMeta
        title="My Approach | Kör Body"
        description="Chiropractic adjustments, soft tissue therapy, cupping, mobility and strengthening, chosen for your body and goals at Kör Body in Fountain Valley, CA."
      />
      <PageHeader eyebrow="Approach & techniques" title="Nothing I do is random.">
        <p>
          Every treatment choice has a reason. Your assessment, comfort and goals guide which
          techniques we use, and we&rsquo;ll discuss the plan together.
        </p>
      </PageHeader>

      <section className="section section--sand">
        <div className="techniques">
          {techniques.map((technique) => (
            <article key={technique.title} className="technique">
              <Photo
                src={technique.photo?.src}
                alt={technique.photo?.alt}
                label={`Photo: ${technique.title}`}
                className="technique__photo"
              />
              <h2 className="technique__title">{technique.title}</h2>
              <p className="technique__text">{technique.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section approach-closing">
        <h2 className="heading">
          The point isn&rsquo;t to do everything. <em>It&rsquo;s to do what makes sense for you.</em>
        </h2>
        <Button to="/what-to-expect" variant="outline">
          See what to expect
        </Button>
      </section>

      <FinalCta>
        <p>You don&rsquo;t need to know exactly what&rsquo;s wrong before reaching out.</p>
        <p>We&rsquo;ll start together.</p>
      </FinalCta>
    </>
  )
}

export default Approach
