import { Link } from 'react-router-dom'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, OFFICE_ADDRESS, OFFICE_HOST, footerLinks } from '../../content/site'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <p className="footer__name">Kör Body</p>
        <p className="footer__sub">(Chiropractic &amp; Wellness)</p>
        <p className="footer__signoff">Making chiropractic care feel human.</p>
      </div>

      <nav className="footer__nav" aria-label="Footer">
        {footerLinks.map((link) => (
          <Link key={link.to} to={link.to}>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="footer__details">
        <p>Fountain Valley, California</p>
        <p>↳ Dr. Tiffany Nguyen, DC, California Licensed Chiropractor</p>
        <p>
          ↳ {OFFICE_HOST}, {OFFICE_ADDRESS}
        </p>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="footer__social"
        >
          ↳ @{INSTAGRAM_HANDLE}
        </a>
      </div>
    </footer>
  )
}

export default Footer
