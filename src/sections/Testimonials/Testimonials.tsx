import Button from '../../components/Button/Button'
import { REVIEWS_URL, testimonials } from '../../content/site'
import './Testimonials.css'

// Patient testimonials, each shown as a postage stamp on the deep green.
function Testimonials() {
  return (
    <section className="testimonials">
      <p className="testimonials__eyebrow">Real people. Real experiences.</p>
      <h2 className="testimonials__title">
        People who feel like <em>themselves again.</em>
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
