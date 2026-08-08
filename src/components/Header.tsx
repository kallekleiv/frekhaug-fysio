import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const BOOKING_URL = 'https://my.pasientsky.no/'

export default function Header() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? 'text-sky-700 font-medium'
      : 'text-gray-600 hover:text-sky-700 transition-colors'

  return (
    <header className="site-header">
      <div className="layout">
        <div className="nav-bar">
          <Link to="/" className="text-sky-600 font-semibold text-base leading-tight">
            Frekhaug<br />Fysioterapisenter
          </Link>

          <nav className="nav-desktop">
            <NavLink to="/" end className={linkClass}>Hjem</NavLink>
            <NavLink to="/trygg-rygg" className={linkClass}>Trygg rygg</NavLink>
            <NavLink to="/ansatte" className={linkClass}>Våre ansatte</NavLink>
            <NavLink to="/kontakt" className={linkClass}>Kontakt</NavLink>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm"
            >
              Book time
            </a>
          </nav>

          <button
            className="md:hidden p-2 text-gray-600 hover:text-sky-700"
            onClick={() => setOpen(!open)}
            aria-label="Åpne meny"
          >
            {open ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <div className="nav-mobile">
          <NavLink to="/" end className={linkClass} onClick={() => setOpen(false)}>Hjem</NavLink>
          <NavLink to="/trygg-rygg" className={linkClass} onClick={() => setOpen(false)}>Trygg rygg</NavLink>
          <NavLink to="/ansatte" className={linkClass} onClick={() => setOpen(false)}>Våre ansatte</NavLink>
          <NavLink to="/kontakt" className={linkClass} onClick={() => setOpen(false)}>Kontakt</NavLink>
        </div>
      )}
    </header>
  )
}
