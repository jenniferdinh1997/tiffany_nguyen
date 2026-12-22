import Photo from '../../components/Photo/Photo'
import './SelfCare.css'

// "Self-care goes deeper." Lifestyle message beside a treatment photo.
function SelfCare() {
  return (
    <section className="self-care">
      <div className="self-care__text">
        <p className="self-care__eyebrow">Self-care</p>
        <h2 className="self-care__title">Self-care goes deeper</h2>
        <div className="self-care__body">
          <p>
            We invest time in caring for our skin, our appearance, our routines and the things that
            make us feel like ourselves. But how often do we give that same attention to the body
            that carries us through it all?
          </p>
          <p>
            At Kör Body, we believe caring for how your body feels and functions deserves a place
            in your self-care routine.
          </p>
          <p>
            Wellness isn&rsquo;t about achieving perfection. It&rsquo;s about building a
            relationship with yourself rooted in understanding, appreciation and intention.
          </p>
          <p className="self-care__statement">
            Feeling confident in yourself goes deeper than what you see in the mirror.
          </p>
        </div>
      </div>
      <Photo
        src="/images/cupping.webp"
        alt="Cupping therapy on a patient's lower back"
        className="self-care__photo"
      />
    </section>
  )
}

export default SelfCare
