import Button from '../../components/Button/Button'
import FinalCta from '../../components/FinalCta/FinalCta'
import PageHeader from '../../components/PageHeader/PageHeader'
import PageMeta from '../../components/PageMeta/PageMeta'
import Photo from '../../components/Photo/Photo'
import { BOOKING_URL } from '../../content/site'
import Credentials from '../../sections/Credentials/Credentials'
import './About.css'

function About() {
  return (
    <>
      <PageMeta
        title="Meet Dr. Tiffany Nguyen, DC | Kör Body"
        description="Meet Dr. Tiffany Nguyen, DC, the movement-based chiropractor behind Kör Body Chiropractic & Wellness in Fountain Valley, CA."
      />
      <PageHeader eyebrow="About Dr. Tiffany" title="I wasn’t the athlete in the room.">
        <p>
          Growing up, I wasn&rsquo;t naturally athletic or strong. My journey into chiropractic
          started with watching my dad experience chronic pain and wanting to understand how I
          could help.
        </p>
        <p>
          When I entered chiropractic school, I was learning how to care for other people while
          figuring out my own relationship with movement and strength. At times, I felt
          underestimated because I was small, because I was a woman and because I didn&rsquo;t fit
          the mold of what a chiropractor was supposed to look like.
        </p>
        <p>
          Over time, strength training helped me build confidence in my own body. I learned what it
          feels like to start from zero, and it changed how I wanted to show up for patients.
        </p>
      </PageHeader>

      <section className="section section--tight">
        <Photo
          src="/images/dr-tiffany-cupping-stretch.webp"
          alt="Dr. Tiffany stretching a patient's leg during a treatment"
          position="center 30%"
          className="about__photo"
        />
      </section>

      <section className="section section--sand">
        <div className="split split--top">
          <h2 className="heading">That&rsquo;s why I created Kör Body.</h2>
          <div className="prose prose--lead">
            <p>
              Through chiropractic school, I interned at seven different offices, learning from
              different doctors, techniques and patient populations. Since becoming a chiropractor,
              the most meaningful part of my work has been getting to know my patients&rsquo;
              stories and seeing their progress.
            </p>
            <p>
              I wanted to create a space where care didn&rsquo;t feel rushed, intimidating or
              one-size-fits-all. Where you could ask questions, understand what we&rsquo;re working
              on and have an active role in your own care.
            </p>
            <p>
              To me, the core represents a foundation for movement, strength, self-care and
              confidence. Kör Body is built around that idea: meeting you where you are, caring for
              the whole person and helping you feel more capable in your body.
            </p>
            <p className="pull-quote">
              You don&rsquo;t need to be athletic, flexible or have all the answers. Everyone
              starts somewhere, and I&rsquo;d love to be part of your journey.
            </p>
            <div>
              <Button to={BOOKING_URL}>Book a visit with Dr. Tiffany</Button>
            </div>
          </div>
        </div>
      </section>

      <Credentials />

      <FinalCta>
        <p>You don&rsquo;t need to know exactly what&rsquo;s wrong before reaching out.</p>
        <p>We&rsquo;ll start together.</p>
      </FinalCta>
    </>
  )
}

export default About
