import FinalCta from '../../components/FinalCta/FinalCta'
import NewsletterSignup from '../../components/NewsletterSignup/NewsletterSignup'
import PageMeta from '../../components/PageMeta/PageMeta'
import Approach from '../../sections/Approach/Approach'
import FaqSection from '../../sections/FaqSection/FaqSection'
import Hero from '../../sections/Hero/Hero'
import Identification from '../../sections/Identification/Identification'
import MeetDoctor from '../../sections/MeetDoctor/MeetDoctor'
import ServicesDark from '../../sections/ServicesDark/ServicesDark'
import Testimonials from '../../sections/Testimonials/Testimonials'
import Timeline from '../../sections/Timeline/Timeline'
import './Home.css'

// Sections follow the Kör Body Website Copy Guide: first impression, then trust, then booking.
function Home() {
  return (
    <>
      <PageMeta
        title="Kör Body Chiropractic & Wellness | Fountain Valley, CA"
        description="Personalized, one-on-one movement-based chiropractic care with Dr. Tiffany Nguyen in Fountain Valley, CA. Learn about services and what to expect."
      />
      <Hero />
      <Identification />
      <Approach />
      <MeetDoctor />
      <ServicesDark />
      <Testimonials />
      <Timeline />
      <FaqSection />
      <NewsletterSignup />
      <FinalCta>
        <p>
          Find Kör Body inside Skin &amp; Soul in Fountain Valley, California. You don&rsquo;t need
          to know exactly what&rsquo;s wrong before reaching out. We&rsquo;ll start together.
        </p>
      </FinalCta>
    </>
  )
}

export default Home
