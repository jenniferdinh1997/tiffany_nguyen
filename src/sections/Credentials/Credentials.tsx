import { credentials } from '../../content/site'
import './Credentials.css'

// Certifications, each linking to the certifying organization's website.
function Credentials() {
  return (
    <section className="credentials">
      <h2 className="credentials__title">Certifications</h2>
      <ul className="credentials__grid">
        {credentials.map((item) => (
          <li key={item.title}>
            <a
              className="credentials__card"
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div>
                <h3 className="credentials__name">{item.title}</h3>
                <p className="credentials__description">{item.description}</p>
              </div>
              <span className="credentials__link">
                Learn more at {item.source}
                <span aria-hidden="true"> &#8599;</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Credentials
