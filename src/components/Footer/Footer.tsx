import { Link } from 'react-router-dom'
import Logo from '../Logo/Logo'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, OFFICE_ADDRESS, OFFICE_HOST, footerLinks } from '../../content/site'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <Logo variant="lockup" tone="light" className="footer__logo" title="Kör Body Chiropractic & Wellness" />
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
