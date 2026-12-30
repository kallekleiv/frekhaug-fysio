import { Link } from 'react-router-dom'
import CallButton from '../components/CallButton'

export default function NotFound() {
  return (
    <section className="py-14 md:py-20">
      <div className="layout-narrow text-center">
        <p className="text-6xl font-bold text-sky-200" aria-hidden="true">404</p>
        <h1 className="h1 mt-4 text-sky-950">Denne siden finnes ikke</h1>
        <p className="body mx-auto mt-4 max-w-md">
          Siden du leter etter eksisterer ikke eller har blitt flyttet.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">Til forsiden</Link>
          <CallButton />
        </div>
      </div>
    </section>
  )
}
