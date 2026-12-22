import FinalCta from '../../components/FinalCta/FinalCta'
import PageMeta from '../../components/PageMeta/PageMeta'
import Hero from '../../sections/Hero/Hero'
import MeetDoctor from '../../sections/MeetDoctor/MeetDoctor'
import SelfCare from '../../sections/SelfCare/SelfCare'
import ServicesDark from '../../sections/ServicesDark/ServicesDark'
import Testimonials from '../../sections/Testimonials/Testimonials'
import Timeline from '../../sections/Timeline/Timeline'
import Welcome from '../../sections/Welcome/Welcome'
import './Home.css'

// Order follows the revised Website Copy Guide: hero and welcome, the care experience and
// services, self-care philosophy, founder introduction and a booking invitation.
function Home() {
  return (
    <>
      <PageMeta
        title="Kör Body Chiropractic & Wellness | Fountain Valley, CA"
        description="Personalized chiropractic care in Fountain Valley, CA that brings together hands-on bodywork, core rehabilitation, movement and education to help you feel more confident in your body."
      />
      <Hero />
      <Welcome />
      <Timeline />
      <ServicesDark />
      <SelfCare />
      <MeetDoctor />
      <Testimonials />
      <FinalCta>
        <p>
          You don&rsquo;t need to have everything figured out to begin prioritizing your physical
          well-being.
        </p>
        <p>
          Whether you&rsquo;re experiencing discomfort, navigating changes in your body or looking
          for a more intentional approach to care, we&rsquo;re here to support you.
        </p>
        <p>Let&rsquo;s discover what your body needs, together.</p>
        <p className="pull-quote">Confidence in your body begins at the core.</p>
      </FinalCta>
    </>
  )
}

export default Home
