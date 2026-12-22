import Button from '../../components/Button/Button'
import Photo from '../../components/Photo/Photo'
import './Approach.css'

// "More than just an adjustment." How Dr. Tiffany's care differs.
function Approach() {
  return (
    <section className="approach">
      <div className="approach__text">
        <p className="approach__eyebrow">My approach</p>
        <h2 className="approach__title">More than just an adjustment.</h2>
        <div className="approach__body">
          <p>
            Your symptoms are only part of your story. I want to understand your lifestyle, how you
            move, what matters to you and what you want to get back to doing.
          </p>
          <p>
            Your visit may combine chiropractic adjustments, hands-on soft tissue work, mobility and
            strengthening strategies when appropriate. Each treatment choice has a reason, and I
            want you to understand yours.
          </p>
        </div>
        <Button to="/approach" variant="outline">
          See how I treat
        </Button>
      </div>
      <Photo
        src="/images/cupping.webp"
        alt="Cupping therapy on a patient's lower back"
        className="approach__photo"
      />
    </section>
  )
}

export default Approach
