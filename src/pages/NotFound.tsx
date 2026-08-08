import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Side ikke funnet – Frekhaug Fysioterapisenter'
  }, [])

  return (
    <section className="relative min-h-[80vh] flex items-center">
      <div className="absolute inset-0">
        <img src="/images/frontpage_alt.jpg" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-sky-900/65" />
      </div>

      <div className="layout relative py-24 text-center">
        <p className="text-sky-300 text-8xl font-bold mb-6 opacity-50">404</p>
        <h1 className="h1 text-white mb-4">Denne siden finnes ikke</h1>
        <p className="text-sky-100 text-lg mb-10 max-w-md mx-auto">
          Siden du leter etter eksisterer ikke eller har blitt flyttet.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/" className="btn-white">Til forsiden</Link>
          <Link to="/kontakt" className="btn-ghost">Kontakt oss</Link>
        </div>
      </div>
    </section>
  )
}
