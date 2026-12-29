import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import navbarLine from '../assets/navbar-line.svg'
import navbarLineDark from '../assets/navbar-line-dark.svg'
import highlightedLine from '../assets/highlighted-line.svg'
import { brand } from '../data'
import './Nav.css'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Book Online', to: '/book' },
  { label: 'Service Menu', to: '/services' },
  { label: 'Our Story', to: '/our-story' },
]

type Props = {
  /** "home" sits on the dark hero photo; "page" is the light header used by inner pages */
  variant: 'home' | 'page'
}

export default function Nav({ variant }: Props) {
  // Mobile menu (the toggle is only visible on small screens)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <nav className={`nav nav--${variant}${open ? ' is-open' : ''}`}>
      <img className="nav__line" src={variant === 'home' ? navbarLine : navbarLineDark} alt="" />
      <Link className="nav__logo" to="/" onClick={() => setOpen(false)}>
        {brand.name}
      </Link>

      <button
        type="button"
        className="nav__toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="nav-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
        <span />
      </button>

      <div className="nav__menu" id="nav-menu">
        <ul className="nav__links">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end className="nav__link" onClick={() => setOpen(false)}>
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && variant === 'home' && (
                      <img className="nav__highlight" src={highlightedLine} alt="" />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
        <NavLink className="btn btn--filled nav__cta" to="/contact" onClick={() => setOpen(false)}>
          Contact Us
        </NavLink>
      </div>
    </nav>
  )
}
