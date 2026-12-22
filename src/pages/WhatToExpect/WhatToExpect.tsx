import Button from '../../components/Button/Button'
import FinalCta from '../../components/FinalCta/FinalCta'
import PageHeader from '../../components/PageHeader/PageHeader'
import PageMeta from '../../components/PageMeta/PageMeta'
import StepList from '../../components/StepList/StepList'
import { BOOKING_URL, firstVisitSteps } from '../../content/site'
import './WhatToExpect.css'

function WhatToExpect() {
  return (
    <>
      <PageMeta
        title="What to Expect | Kör Body"
        description="Your first chiropractic visit at Kör Body in five steps: connect, clarity, cultivate, restore and transform."
      />
      <PageHeader eyebrow="What to expect" title="Let’s figure it out together.">
        <p>
          You don&rsquo;t need to know what&rsquo;s wrong before your first visit. Here&rsquo;s how
          we&rsquo;ll get started.
        </p>
      </PageHeader>

      <section className="section section--sand">
        <StepList steps={firstVisitSteps} />
        {/* TODO: add JaneApp intake and arrival instructions here once booking is live. */}
      </section>

      <section className="section expect-closing">
        <h2 className="heading">You deserve care that meets you where you are.</h2>
        <Button to={BOOKING_URL}>Book your first visit</Button>
      </section>

      <FinalCta>
        <p>You don&rsquo;t need to know exactly what&rsquo;s wrong before reaching out.</p>
        <p>We&rsquo;ll start together.</p>
      </FinalCta>
    </>
  )
}

export default WhatToExpect
