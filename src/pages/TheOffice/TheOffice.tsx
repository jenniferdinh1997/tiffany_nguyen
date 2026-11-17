import Button from '../../components/Button/Button'
import FinalCta from '../../components/FinalCta/FinalCta'
import PageHeader from '../../components/PageHeader/PageHeader'
import StepList from '../../components/StepList/StepList'
import { MAPS_URL, OFFICE_ADDRESS, OFFICE_HOURS, OFFICE_PARKING, type Step } from '../../content/site'
import './TheOffice.css'

const visitSteps: Step[] = [
  {
    number: '1',
    name: 'Book',
    title: 'Book your time.',
    text: 'Choose your appointment time and complete your intake forms before your visit.',
  },
  {
    number: '2',
    name: 'Arrive',
    title: 'Come to the office.',
    text: 'Arrive a few minutes early, in something you can comfortably move in.',
  },
  {
    number: '3',
    name: 'We assess',
    title: "We figure out what's going on.",
    text: "We'll talk, assess, and figure out what's actually going on.",
  },
  {
    number: '4',
    name: 'We treat',
    title: 'Hands-on and unrushed.',
    text: 'Your appointment is hands-on, personalized, and unrushed.',
  },
  {
    number: '5',
    name: 'You keep building',
    title: 'You leave with a plan.',
    text: "You'll leave with recommendations to help you continue working toward your goals.",
  },
]

function TheOffice() {
  return (
    <>
      <PageHeader eyebrow="Visit the office" title="Unrushed care, one person at a time.">
        <p>Kör was created for people who want more from their healthcare experience.</p>
        <p className="pull-quote">
          More time.
          <br />
          More privacy.
          <br />
          More personalization.
          <br />
          Less rushing.
        </p>
      </PageHeader>

      <section className="section section--sand">
        <p className="eyebrow">What your visit looks like</p>
        <StepList steps={visitSteps} />
      </section>

      <section className="section">
        <div className="split">
          <div>
            <p className="eyebrow">Location</p>
            <h2 className="heading">Orange County, California</h2>
            <dl className="office__details">
              <dt>Address</dt>
              <dd>{OFFICE_ADDRESS}</dd>
              <dt>Hours</dt>
              <dd>{OFFICE_HOURS}</dd>
              <dt>Parking</dt>
              <dd>{OFFICE_PARKING}</dd>
            </dl>
          </div>
          <div>
            <Button to={MAPS_URL ?? '/contact#question'}>
              {MAPS_URL ? 'Get directions' : 'Ask a question'}
            </Button>
          </div>
        </div>
      </section>

      <FinalCta>
        <p>You don&rsquo;t need to know exactly what&rsquo;s wrong before reaching out.</p>
        <p>We&rsquo;ll take it from there.</p>
      </FinalCta>
    </>
  )
}

export default TheOffice
