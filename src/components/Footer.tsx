import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="layout py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Brand */}
          <div>
            <h3 className="text-gray-900 font-semibold text-lg mb-3">Frekhaug Fysioterapisenter</h3>
            <p className="body-sm">
              Erfarne fysioterapeuter med solid kompetanse, lokalisert i Frekhaug i Alver kommune.
            </p>
          </div>

          {/* Nav + contact side by side */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-gray-700 font-medium mb-4">Sider</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="footer-link">Hjem</Link></li>
                <li><Link to="/trygg-rygg" className="footer-link">Trygg rygg</Link></li>
                <li><Link to="/ansatte" className="footer-link">Våre ansatte</Link></li>
                <li><Link to="/kontakt" className="footer-link">Kontakt</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-gray-700 font-medium mb-4">Kontakt</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>Havnevegen 28, 5918 Frekhaug</li>
                <li><a href="tel:+4756978888" className="footer-link">56 97 88 88</a></li>
                <li><a href="mailto:oekalle@online.no" className="footer-link">oekalle@online.no</a></li>
                <li className="pt-1 text-gray-400">Man–fre: 08:00–16:00</li>
              </ul>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Frekhaug Fysioterapisenter. Alle rettigheter forbeholdt.
        </div>
      </div>
    </footer>
  )
}
