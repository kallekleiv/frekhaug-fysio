import { Link, NavLink } from 'react-router-dom'
import { clinic } from '../content/clinic'
import Figure from './Figure'

export default function Header() {
  return (
    <header>
      <div className="layout pt-4 pb-2 sm:py-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="brand flex items-center gap-2 font-semibold text-lg sm:text-xl tracking-tight text-brand-deep">
          <Figure className="w-9 h-9 text-brand-logo" />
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
