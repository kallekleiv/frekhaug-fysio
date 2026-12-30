import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { clinic } from '../content/clinic'
import { PhoneIcon } from './Icons'

const links = [
  { to: '/', label: 'Hjem', end: true },
  { to: '/trygg-rygg', label: 'Trygg rygg', end: false },
  { to: '/ansatte', label: 'Våre ansatte', end: false },
  { to: '/kontakt', label: 'Kontakt', end: false },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Close the menu after navigating.
  useEffect(() => setOpen(false), [pathname])

  // Close on Escape while open.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header">
      <div className="layout">
        <div className="nav-bar">
          <Link to="/" className="brand">
            Frekhaug<br />Fysioterapisenter
          </Link>

          <nav className="nav-desktop" aria-label="Hovedmeny">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className="nav-link">
                {l.label}
              </NavLink>
            ))}
            <a href={clinic.phoneHref} className="nav-phone">
              <PhoneIcon className="w-5 h-5" />
              {clinic.phone}
            </a>
            <a href={clinic.bookingUrl} target="_blank" rel="noopener noreferrer" className="nav-cta">
              Book time
            </a>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <a href={clinic.phoneHref} className="call-fab" aria-label={`Ring ${clinic.phone}`}>
              <PhoneIcon className="w-5 h-5" />
            </a>
            <button
              type="button"
              className="menu-button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobilmeny"
              aria-label={open ? 'Lukk meny' : 'Åpne meny'}
            >
              <span className="menu-bar" />
              <span className="menu-bar" />
              <span className="menu-bar" />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav id="mobilmeny" className="nav-mobile" aria-label="Mobilmeny">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className="nav-mobile-link">
              {l.label}
            </NavLink>
          ))}
          <a
            href={clinic.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-2"
            onClick={() => setOpen(false)}
          >
            Book time
          </a>
        </nav>
      )}
    </header>
  )
}
