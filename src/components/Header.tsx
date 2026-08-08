import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const BOOKING_URL = 'https://pasientsky.no'

export default function Header() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? 'text-emerald-700 font-medium'
      : 'text-gray-600 hover:text-emerald-700 transition-colors'

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-emerald-800 font-semibold text-base leading-tight">
            Frekhaug<br />Fysioterapisenter
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <NavLink to="/" end className={linkClass}>Hjem</NavLink>
            <NavLink to="/trygg-rygg" className={linkClass}>Trygg rygg</NavLink>
            <NavLink to="/ansatte" className={linkClass}>Våre ansatte</NavLink>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors"
            >
              Book time
            </a>
          </nav>

          <button
            className="md:hidden p-2 text-gray-600 hover:text-emerald-700"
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
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-5 flex flex-col gap-4">
          <NavLink to="/" end className={linkClass} onClick={() => setOpen(false)}>Hjem</NavLink>
          <NavLink to="/trygg-rygg" className={linkClass} onClick={() => setOpen(false)}>Trygg rygg</NavLink>
          <NavLink to="/ansatte" className={linkClass} onClick={() => setOpen(false)}>Våre ansatte</NavLink>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-700 text-white text-center px-5 py-2.5 rounded-full text-sm font-medium"
            onClick={() => setOpen(false)}
          >
            Book time
          </a>
        </div>
      )}
    </header>
  )
}
