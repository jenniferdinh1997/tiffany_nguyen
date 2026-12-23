import Button from '../../components/Button/Button'
import { REVIEWS_URL, testimonials } from '../../content/site'
import './Testimonials.css'

// Approved patient testimonials, each shown as a quote card on the deep green.
// Hidden until there is at least one approved testimonial with permission to share.
function Testimonials() {
  if (testimonials.length === 0) return null

  return (
    <section className="testimonials">
      <p className="testimonials__eyebrow">Patient experiences</p>
      <h2 className="testimonials__title">Stories of Kör Body</h2>
      <p className="testimonials__intro">
        Every body has a unique story. Here are a few from those who have trusted Dr. Tiffany with
        their care.
      </p>
      <ul className="testimonials__list">
        {testimonials.map((item, i) => (
          <li key={i}>
            <figure className="testimonial">
              <span className="testimonial__stars" aria-hidden="true">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </span>
              <span className="testimonial__mark" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="testimonial__quote">{item.quote}</blockquote>
              <span className="testimonial__mark testimonial__mark--end" aria-hidden="true">
                &rdquo;
              </span>
              {item.author && <figcaption className="testimonial__author">{item.author}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
      {REVIEWS_URL && (
        <div className="testimonials__more">
          <Button to={REVIEWS_URL} variant="light">
            Read more reviews
          </Button>
        </div>
      )}
    </section>
  )
}

export default Testimonials
