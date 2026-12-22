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
      <p className="meet__eyebrow">Meet the founder</p>
      <h2 className="meet__title">Hey, I&rsquo;m Dr. Tiffany!</h2>
      <div className="meet__body">
        <p className="meet__lead">
          I&rsquo;m a movement-based chiropractor who believes good care starts with actually
          listening.
        </p>
        <p>
          I wasn&rsquo;t the athlete in the room growing up. I know what it feels like to be a
          beginner. That&rsquo;s why I&rsquo;ve created a space where you can feel comfortable
          asking questions and learning about your body, no matter where you&rsquo;re starting.
        </p>
      </div>
      <Button to="/about" variant="outline">
        Meet your chiropractor
      </Button>
      <PressFeature />
    </section>
  )
}

export default MeetDoctor
