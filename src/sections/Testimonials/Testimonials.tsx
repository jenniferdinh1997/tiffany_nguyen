import Button from '../../components/Button/Button'
import { REVIEWS_URL, testimonials } from '../../content/site'
import './Testimonials.css'

// Approved patient testimonials, each shown as a postage stamp on the deep green.
// Hidden until there is at least one approved testimonial with permission to share.
function Testimonials() {
  if (testimonials.length === 0) return null

  return (
    <section className="testimonials">
      <p className="testimonials__eyebrow">Patient experience</p>
      <h2 className="testimonials__title">
        Real care. <em>Real connection.</em>
      </h2>
      <ul className="testimonials__stamps">
        {testimonials.map((item, i) => (
          <li key={i} className="stamp">
            <figure className="stamp__inner">
              <blockquote className="stamp__quote">{item.quote}</blockquote>
              <figcaption className="stamp__author">{item.author}</figcaption>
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
