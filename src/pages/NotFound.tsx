import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'

export default function NotFound() {
  return (
    <>
      <PageTitle title="Denne siden finnes ikke" />
      <p className="layout py-14">
        <Link to="/" className="link">Gå til forsiden</Link>
      </p>
    </>
  )
}
