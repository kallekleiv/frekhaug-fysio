import { Link } from 'react-router-dom'
import type { StaffMember } from '../content/staff'

// First and last name initials, e.g. "Ingvild Bergan Martinsen" -> "IM"
function initials(name: string) {
  const parts = name.trim().split(/\s+/)
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}

export default function StaffCard({ person }: { person: StaffMember }) {
  return (
    <article className="card flex flex-row sm:flex-col">
      <div className="photo-zoom overflow-hidden w-28 shrink-0 aspect-square sm:w-full sm:aspect-[4/5]">
        {person.image ? (
          // On phones the photo is small, so zoom in on the face.
          <div className="w-full h-full origin-[50%_15%] scale-[1.5] sm:scale-100">
            <img
              src={person.image}
              alt={person.name}
              width={800}
              height={1036}
              loading="lazy"
              className="w-full h-full object-cover object-[center_8%]"
            />
          </div>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-sky-50 to-sky-100 flex items-center justify-center" aria-hidden="true">
            <span className="text-3xl sm:text-5xl font-semibold tracking-wide text-sky-700">{initials(person.name)}</span>
          </div>
        )}
      </div>
      <div className="p-4 sm:p-6 min-w-0 flex flex-col justify-center">
        <h3 className="font-bold text-sky-950 text-lg leading-snug">{person.name}</h3>
        <p className="text-sky-700 text-base font-medium mt-0.5">{person.title}</p>
        {person.bio && <p className="body mt-3">{person.bio}</p>}
        {person.link && (
          <Link to={person.link.to} className="text-link mt-2 self-start">
            {person.link.label}
          </Link>
        )}
      </div>
    </article>
  )
}
