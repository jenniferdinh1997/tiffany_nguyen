import Button from '../Button/Button'
import { FEATURE_URL } from '../../content/site'
import './PressFeature.css'

// Compact "As seen in VoyageLA" card with a link to the article.
function PressFeature() {
  return (
    <aside className="press" aria-label="As seen in VoyageLA">
      <img
        className="press__phone"
        src="/images/voyagela-feature.jpg"
        alt="VoyageLA article: Conversations with Dr. Tiffany Nguyen, DC"
        loading="lazy"
      />
      <div className="press__text">
        <p className="press__label">As seen in</p>
        <p className="press__name">VoyageLA</p>
        <p className="press__title">Conversations with Dr. Tiffany Nguyen, DC</p>
      </div>
      {FEATURE_URL && (
        <Button to={FEATURE_URL} variant="light">
          Read the article
        </Button>
      )}
    </aside>
  )
}

export default PressFeature
