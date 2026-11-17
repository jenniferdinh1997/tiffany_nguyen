import Button from '../../components/Button/Button'
import Photo from '../../components/Photo/Photo'
import { BOOKING_URL, MAPS_URL, OFFICE_ADDRESS } from '../../content/site'
import './OfficeVisit.css'

function OfficeVisit() {
  return (
    <section className="office-visit">
      <div className="office-visit__text">
        <p className="office-visit__eyebrow">The office</p>
        <h2 className="office-visit__title">Unrushed care, in a space made for it.</h2>
        <p className="office-visit__lead">
          No crowded waiting room. No rushing through an appointment because the next patient is
          already waiting.
        </p>
        <hr />
        <p className="office-visit__note">
          Every appointment at Kör is one-on-one and focused entirely on you: comfortable, private,
          and unrushed.
        </p>

        <div className="office-visit__row">
          <div>
            <h3>Location</h3>
            <p>{OFFICE_ADDRESS}</p>
          </div>
          <Button to={MAPS_URL ?? '/the-office'} variant="outline">
            Get directions
          </Button>
        </div>
        <div className="office-visit__row">
          <div>
            <h3>60-minute appointments</h3>
            <p>One-on-one care for new + follow-up patients.</p>
          </div>
          <Button to={BOOKING_URL} variant="outline">
            Book
          </Button>
        </div>
      </div>
      <Photo label="Photo: the office" className="office-visit__photo" />
    </section>
  )
}

export default OfficeVisit
