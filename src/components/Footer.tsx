import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-emerald-900 text-emerald-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-white font-semibold text-lg mb-3">Frekhaug Fysioterapisenter</h3>
            <p className="text-emerald-300 text-sm leading-relaxed">
              Erfarne fysioterapeuter med solid kompetanse, lokalisert i Frekhaug i Alver kommune.
            </p>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4">Sider</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-emerald-300 hover:text-white transition-colors">Hjem</Link></li>
              <li><Link to="/trygg-rygg" className="text-emerald-300 hover:text-white transition-colors">Trygg rygg</Link></li>
              <li><Link to="/ansatte" className="text-emerald-300 hover:text-white transition-colors">Våre ansatte</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4">Kontakt</h4>
            <ul className="space-y-2 text-sm text-emerald-300">
              <li>Havnevegen 28, 5918 Frekhaug</li>
              <li>
                <a href="tel:+4756978888" className="hover:text-white transition-colors">56 97 88 88</a>
              </li>
              <li>
                <a href="mailto:oekalle@online.no" className="hover:text-white transition-colors">oekalle@online.no</a>
              </li>
              <li className="pt-1 text-emerald-400">Man–fre: 08:00–16:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-emerald-800 text-center text-sm text-emerald-500">
          © {new Date().getFullYear()} Frekhaug Fysioterapisenter. Alle rettigheter forbeholdt.
        </div>
      </div>
    </footer>
  )
}
