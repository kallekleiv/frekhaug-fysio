import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page">
      <h1>Denne siden finnes ikke</h1>
      <p className="mt-5">
        <Link to="/" className="link">Gå til forsiden</Link>
      </p>
    </div>
  )
}
