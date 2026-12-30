import { Link } from 'react-router-dom'
import { privateStaff, municipalStaff, type StaffMember } from '../content/staff'

export default function Ansatte() {
  return (
    <div className="page">
      <h1>Våre ansatte</h1>

      <section className="mt-12">
        <h2>Private fysioterapeuter</h2>
        <StaffList people={privateStaff} />
      </section>

      <section className="mt-16 pt-12 border-t border-gray-200">
        <h2>Kommunale fysioterapeuter</h2>
        <p className="mt-2 max-w-2xl">
          Kommunale fysioterapeuter som har Frekhaug Fysioterapisenter som base.{' '}
          <a
            href="https://www.alver.kommune.no/artikkel/fysioterapi"
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            Les mer hos Alver kommune
          </a>
        </p>
        <StaffList people={municipalStaff} />
      </section>
    </div>
  )
}

function StaffList({ people }: { people: StaffMember[] }) {
  return (
    <ul className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-2">
      {people.map((p) => (
        <li key={p.name} className="flex gap-5">
          {p.image ? (
            <img
              src={p.image}
              alt=""
              width={800}
              height={1036}
              className="w-24 h-[7.75rem] sm:w-28 sm:h-36 shrink-0 object-cover rounded-md"
            />
          ) : (
            <div
              aria-hidden="true"
              className="w-24 h-[7.75rem] sm:w-28 sm:h-36 shrink-0 rounded-md bg-gray-100 text-gray-500 text-xl flex items-center justify-center"
            >
              {initials(p.name)}
            </div>
          )}
          <div className="min-w-0 text-base">
            <h3 className="text-lg font-semibold text-gray-900">{p.name}</h3>
            <p className="text-gray-600">{p.title}</p>
            {p.bio && <p className="mt-2">{p.bio}</p>}
            {p.link && (
              <Link to={p.link.to} className="link mt-2 inline-block">
                {p.link.label}
              </Link>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

// First and last name: "Ingvild Bergan Martinsen" becomes "IM".
function initials(name: string) {
  const parts = name.split(' ')
  return parts[0][0] + parts[parts.length - 1][0]
}
