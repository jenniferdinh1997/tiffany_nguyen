import Button from '../../components/Button/Button'
import Photo from '../../components/Photo/Photo'
import PressFeature from '../../components/PressFeature/PressFeature'
import './MeetDoctor.css'

function MeetDoctor() {
  return (
    <section className="meet">
      <Photo
        src="/images/dr-tiffany-cupping-stretch.webp"
        alt="Dr. Tiffany stretching a patient's leg during a cupping treatment"
        position="center 30%"
        className="meet__photo"
      />
      <p className="meet__eyebrow">Meet your chiropractor</p>
      <h2 className="meet__title">Meet Dr. Tiffany</h2>
      <div className="meet__body">
        <p className="meet__lead">
          Hi, I&rsquo;m your chiropractor, movement enthusiast, wellness lover, and the founder of
          Kör Body Chiropractic &amp; Wellness.
        </p>
        <p>
          I believe every body has a story worth understanding. Our experiences shape the way we
          move, feel, and function. Every individual deserves care that is intentional, personal,
          and unrushed.
        </p>
        <p>
          My goal is to create a space where you feel comfortable asking questions, expressing your
          concerns, and learning about your body without feeling intimidated or judged.
        </p>
      </div>
      <Button to="/about" variant="outline">
        More About Dr. Tiffany
      </Button>
      <PressFeature />
    </section>
  )
}

export default MeetDoctor
