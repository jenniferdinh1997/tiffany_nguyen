import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from '../Logo/Logo'
import { BOOKING_URL, BOOK_LABEL, navLinks } from '../../content/site'
import './Navbar.css'

// overlay: white text floating over the home hero photo. Otherwise a solid cream bar.
function Navbar({ overlay = false }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className={`navbar${overlay ? ' navbar--overlay' : ''}`}>
      <Link to="/" className="navbar__brand" onClick={close} aria-label="Kör Body home">
        <Logo variant="mark" tone={overlay ? 'light' : 'dark'} className="navbar__mark" />
        <Logo variant="wordmark" tone={overlay ? 'light' : 'dark'} className="navbar__word" />
      </Link>

      <button
        type="button"
        className="navbar__toggle"
        aria-expanded={open}
        aria-controls="navbar-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? 'Close' : 'Menu'}
      </button>

      <nav id="navbar-menu" className={`navbar__menu${open ? ' is-open' : ''}`}>
        {navLinks.map((link) => (
          <NavLink key={link.to} to={link.to} onClick={close}>
            {link.label}
          </NavLink>
        ))}
        <a
          href={BOOKING_URL}
          className="navbar__cta"
          target="_blank"
          rel="noreferrer"
          onClick={close}
        >
          {BOOK_LABEL}
        </a>
      </nav>
    </header>
  )
}

export default Navbar
