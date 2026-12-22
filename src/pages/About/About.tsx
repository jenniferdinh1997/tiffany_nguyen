import Button from '../../components/Button/Button'
import FinalCta from '../../components/FinalCta/FinalCta'
import PageHeader from '../../components/PageHeader/PageHeader'
import PageMeta from '../../components/PageMeta/PageMeta'
import Photo from '../../components/Photo/Photo'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, meaning, values } from '../../content/site'
import Credentials from '../../sections/Credentials/Credentials'
import './About.css'

function About() {
  return (
    <>
      <PageMeta
        title="Meet Dr. Tiffany Nguyen, DC | Kör Body"
        description="The story, meaning and values behind Kör Body Chiropractic & Wellness, and its founder, Dr. Tiffany Nguyen, DC."
      />
      <PageHeader eyebrow="Founder story" title="The heart behind Kör Body">
        <p>The heart behind Kör Body began long before I became a chiropractor.</p>
        <p>
          Growing up, I watched my father navigate serious health challenges that changed the way
          he experienced his body. Despite the physical limitations he faced, he continued to show
          up for himself and our family with incredible resilience.
        </p>
        <p>
          Through him, I learned that our bodies carry more than our physical experiences. They
          carry our stories, our responsibilities, our challenges and the lives we work so hard to
          build. His journey taught me to see the person beyond their physical limitations, a
          perspective that continues to shape my approach to patient care.
        </p>
        <p>
          My own journey through chiropractic school deepened that understanding. Strength,
          movement and physical confidence didn&rsquo;t always come naturally to me. They were
          things I had to develop through patience, education, practice and a willingness to
          challenge what I believed I was capable of.
        </p>
        <p>
          Those experiences shaped my belief that confidence in our bodies is something we can
          cultivate. Kör Body was created from that belief.
        </p>
        <p>
          I wanted to build a space where people feel heard, understood and supported throughout
          their own journeys. A space where care is intentional, education is approachable and
          progress is personal.
        </p>
        <p>
          My hope is that every person who visits Kör Body leaves with a greater understanding of
          and appreciation for the body they live in.
        </p>
        <p className="about__signoff">
          With love,
          <br />
          Dr. Tiffany Nguyen, DC
          <br />
          <span>Founder of Kör Body Chiropractic &amp; Wellness</span>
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
        <p className="eyebrow">Name and philosophy</p>
        <h2 className="heading">The meaning behind Kör Body</h2>
        <p className="prose prose--lead">
          Kör Body is a reflection of the philosophy behind everything we do.
        </p>
        <ul className="pillars">
          {meaning.map((item) => (
            <li key={item.name} className="pillar">
              <h3 className="pillar__name">{item.name}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="about__closing">
          Together, Kör Body embodies our commitment to whole-person care, intentional movement and
          physical confidence.
        </p>
      </section>

      <section className="section">
        <p className="eyebrow">Mission and vision</p>
        <h2 className="heading">Our mission and vision</h2>
        <div className="mission">
          <div className="mission__item">
            <h3 className="mission__label">Mission</h3>
            <p>
              To inspire confidence in the body through personalized, whole-person chiropractic care
              that combines hands-on treatment, movement, rehabilitation and education. We aim to
              create a supportive environment where individuals feel heard, understood and
              empowered to take an active role in their physical well-being.
            </p>
          </div>
          <div className="mission__item">
            <h3 className="mission__label">Vision</h3>
            <p>
              To redefine the way people experience chiropractic care by making it an intentional,
              approachable and meaningful part of their overall wellness journey. We envision a
              community where caring for how your body feels and functions is valued just as much
              as caring for how it looks, and where physical well-being becomes an expression of
              self-care, confidence and self-respect.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--blush">
        <p className="eyebrow">Core values</p>
        <h2 className="heading">The values at our core</h2>
        <ul className="pillars pillars--three">
          {values.map((item) => (
            <li key={item.name} className="pillar">
              <h3 className="pillar__name">{item.name}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="split split--top">
          <div>
            <p className="eyebrow">About the doctor</p>
            <h2 className="heading">Meet Dr. Tiffany</h2>
          </div>
          <div className="prose prose--lead">
            <p className="pull-quote">
              Hi, I&rsquo;m your chiropractor, movement enthusiast, wellness lover, and the founder
              of Kör Body Chiropractic &amp; Wellness.
            </p>
            <p>
              I believe every body has a story worth understanding. Our experiences shape the way we
              move, feel, and function. Every individual deserves care that is intentional,
              personal, and unrushed.
            </p>
            <p>
              My goal is to create a space where you feel comfortable asking questions, expressing
              your concerns, and learning about your body without feeling intimidated or judged.
            </p>
            <p>
              Throughout my chiropractic education and clinical experience, I sought opportunities
              to learn from a variety of practitioners and treatment approaches, completing
              internships at seven different chiropractic offices. These experiences shaped my
              appreciation for individualized, hands-on care that extends beyond the adjustment.
            </p>
            <p>
              My approach combines chiropractic adjustments, soft tissue therapy, mobility,
              rehabilitation and patient education to support the unique needs of each individual.
            </p>
            <p>
              Outside the treatment room, you might know me as The ChiropracTiff, where I share
              approachable education, relatable experiences and a little humor to make understanding
              your body feel less complicated.
            </p>
            <p>
              I&rsquo;m also a lover of all things beauty, wellness and intentional living. I believe
              taking care of yourself should include taking care of the body that allows you to
              experience everything you love.
            </p>
            <p>
              Whether you&rsquo;re navigating discomfort, looking to improve your movement or simply
              wanting to feel more confident in your body, I&rsquo;m here to meet you where you are.
              I can&rsquo;t wait to be a part of your journey.
            </p>
            <p className="about__credit">Dr. Tiffany Nguyen, DC | California Licensed Chiropractor</p>
          </div>
        </div>
      </section>

      <Credentials />

      <section className="section section--emerald chiropractiff">
        <p className="eyebrow">Personal brand</p>
        <h2 className="heading">Get to know The ChiropracTiff</h2>
        <div className="prose prose--lead">
          <p>
            Chiropractic care doesn&rsquo;t always have to be so serious. Through The ChiropracTiff, Dr.
            Tiffany makes learning about your body approachable, relatable and a little more fun.
          </p>
          <p>
            Discover everyday movement tips, chiropractic education, behind-the-scenes moments and
            wellness content.
          </p>
          <p className="chiropractiff__handle">@{INSTAGRAM_HANDLE}</p>
        </div>
        <Button to={INSTAGRAM_URL} variant="light">
          Connect on Instagram
        </Button>
      </section>

      <FinalCta>
        <p>
          You don&rsquo;t need to have everything figured out to begin prioritizing your physical
          well-being.
        </p>
        <p>Let&rsquo;s discover what your body needs, together.</p>
      </FinalCta>
    </>
  )
}

export default About
