import { credentials } from '../../content/site'
import './Credentials.css'

// Education and certifications, shown as a row of cards.
function Credentials() {
  return (
    <section className="credentials">
      <p className="credentials__eyebrow">Education + certifications</p>
      <h2 className="credentials__title">
        Always learning. <em>Always evolving.</em>
      </h2>
      <ul className="credentials__grid">
        {credentials.map((item) => (
          <li key={item.title} className="credentials__card">
            <h3 className="credentials__name">{item.title}</h3>
            {item.detail && <p className="credentials__detail">{item.detail}</p>}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Credentials
