import './Welcome.css'

// "Care centered around you." The welcome that follows the hero.
function Welcome() {
  return (
    <section className="welcome">
      <p className="welcome__eyebrow">Welcome</p>
      <h2 className="welcome__title">Care centered around you</h2>
      <div className="welcome__body">
        <p>
          At Kör Body Chiropractic &amp; Wellness, we believe caring for your body goes beyond
          addressing discomfort. It&rsquo;s about understanding your body, discovering what
          it&rsquo;s capable of and developing the confidence to move through life on your own
          terms.
        </p>
        <p>
          Your body has carried you through every chapter of your life, from the long workdays and
          milestones to the challenges and changes. We believe your care should reflect that.
        </p>
        <p>
          We take the time to understand what you&rsquo;re experiencing, who you are, how you move
          and what matters most to you. By combining chiropractic care, soft tissue therapy,
          rehabilitation and movement education, we create a care experience that reflects your
          individual needs.
        </p>
        <p className="welcome__statement">
          You&rsquo;re more than a symptom, a diagnosis or a number on a schedule. You&rsquo;re at
          the core of everything we do.
        </p>
      </div>
    </section>
  )
}

export default Welcome
