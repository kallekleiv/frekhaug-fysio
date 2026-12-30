import { Link, NavLink } from 'react-router-dom'
import { clinic } from '../content/clinic'

export default function Header() {
  return (
    <header className="border-b border-gray-200">
      <div className="layout py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between sm:py-5">
        <Link to="/" className="font-semibold text-lg text-sky-900">
          {clinic.name}
        </Link>
        <nav aria-label="Hovedmeny" className="flex gap-6 sm:gap-8">
          <NavLink to="/" end className="nav-link">Hjem</NavLink>
          <NavLink to="/trygg-rygg" className="nav-link">Trygg rygg</NavLink>
          <NavLink to="/ansatte" className="nav-link">Våre ansatte</NavLink>
        </nav>
      </div>
    </header>
  )
}
