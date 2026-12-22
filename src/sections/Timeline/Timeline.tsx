import Button from '../../components/Button/Button'
import { firstVisitSteps } from '../../content/site'
import './Timeline.css'

function Timeline() {
  return (
    <section className="timeline">
      <header className="timeline__header">
        <p className="timeline__eyebrow">What to expect</p>
        <h2 className="timeline__title">Let&rsquo;s figure it out together.</h2>
        <p className="timeline__intro">
          You don&rsquo;t need to know what&rsquo;s wrong before your first visit. Here&rsquo;s how
          we&rsquo;ll get started.
        </p>
      </header>

      <ol className="timeline__list">
        {firstVisitSteps.map((step, i) => (
          <li key={step.number} className={`timeline__step${i % 2 ? ' is-flipped' : ''}`}>
            <div className="timeline__polaroid">
              {step.photo ? (
                <img
                  className="timeline__polaroid-photo"
                  src={step.photo.src}
                  alt={step.photo.alt}
                  loading="lazy"
                />
              ) : (
                <div className="timeline__polaroid-photo" aria-hidden="true" />
              )}
            </div>
            <span className="timeline__number">{i + 1}</span>
            <div className="timeline__text">
              <h3 className="timeline__name">{step.name}</h3>
              <p className="timeline__step-title">{step.title}</p>
              <p className="timeline__step-body">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <footer className="timeline__footer">
        <p>You deserve care that meets you where you are.</p>
        <Button to="/what-to-expect" variant="outline">
          See what to expect
        </Button>
      </footer>
    </section>
  )
}

export default Timeline
