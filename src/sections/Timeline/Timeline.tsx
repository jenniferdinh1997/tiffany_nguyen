import Button from '../../components/Button/Button'
import { careSteps } from '../../content/site'
import './Timeline.css'

function Timeline() {
  return (
    <section className="timeline">
      <header className="timeline__header">
        <p className="timeline__eyebrow">Your experience</p>
        <h2 className="timeline__title">Care that takes the time to understand you</h2>
        <p className="timeline__intro">
          No two bodies are the same. Our one-on-one appointments are designed to give you time,
          attention and individualized care.
        </p>
      </header>

      <ol className="timeline__list">
        {careSteps.map((step, i) => (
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
        <Button to="/new-patients" variant="outline">
          What to Expect as a New Patient
        </Button>
      </footer>
    </section>
  )
}

export default Timeline
