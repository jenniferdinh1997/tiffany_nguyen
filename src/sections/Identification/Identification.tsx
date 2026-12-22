import './Identification.css'

// "You don't have to be an athlete to be here." Helps visitors see themselves in the practice.
function Identification() {
  return (
    <section className="identification">
      <p className="identification__eyebrow">Everyone starts somewhere</p>
      <h2 className="identification__title">
        You don&rsquo;t have to be an athlete <em>to be here.</em>
      </h2>
      <div className="identification__body">
        <p>
          Maybe you spend hours leaning over clients or working at a desk. Maybe you want to return
          to your favorite workouts, feel more comfortable during pregnancy, or simply understand
          why your body feels different lately.
        </p>
        <p>
          Whatever your starting point, you deserve care that takes the time to understand you. At
          Kör Body, we start with a conversation and build from there.
        </p>
      </div>
    </section>
  )
}

export default Identification
