import { Link } from 'react-router-dom'
import { clinic } from '../content/clinic'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="layout py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-sky-950 font-semibold text-xl mb-3">{clinic.name}</h2>
            <p className="text-base text-gray-700 leading-relaxed">
              Erfarne fysioterapeuter med solid kompetanse, lokalisert i Frekhaug i Alver kommune.
            </p>
          </div>

          <div className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-8">
            <nav aria-label="Sider">
              <h3 className="text-sky-950 font-semibold text-base mb-2">Sider</h3>
              <ul className="text-base">
                <li><Link to="/" className="footer-link">Hjem</Link></li>
                <li><Link to="/trygg-rygg" className="footer-link">Trygg rygg</Link></li>
                <li><Link to="/ansatte" className="footer-link">Våre ansatte</Link></li>
                <li><Link to="/kontakt" className="footer-link">Kontakt</Link></li>
              </ul>
            </nav>

            <div>
              <h3 className="text-sky-950 font-semibold text-base mb-2">Kontakt</h3>
              <address className="not-italic text-base text-gray-800 leading-relaxed">
                {clinic.street}
                <br />
                {clinic.postalCode} {clinic.city}
              </address>
              <ul className="text-base mt-1">
                <li><a href={clinic.phoneHref} className="footer-link">{clinic.phone}</a></li>
                <li><a href={`mailto:${clinic.email}`} className="footer-link">{clinic.email}</a></li>
              </ul>
              <p className="text-base text-gray-800 mt-2">
                {clinic.hoursDays}: {clinic.hours}
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          © {clinic.name}. Alle rettigheter forbeholdt.
        </div>
      </div>
    </footer>
  )
}
