import { Link } from 'react-router-dom'
import { asset } from '../asset'
import Figure from '../components/Figure'
import PageTitle from '../components/PageTitle'
import { privateStaff, municipalStaff, type StaffMember } from '../content/staff'

export default function Ansatte() {
  return (
    <>
      <PageTitle title="Våre ansatte">
        Vi er private og kommunale fysioterapeuter som jobber på Frekhaug Fysioterapisenter.
      </PageTitle>

      <section className="layout py-14 sm:py-20">
        <h2>Private fysioterapeuter</h2>
        <StaffList people={privateStaff} />
      </section>

      <section className="bg-brand-pale">
        <div className="layout py-14 sm:py-20">
          <h2>Kommunale fysioterapeuter</h2>
          <p className="mt-3 max-w-2xl">
            Kommunale fysioterapeuter som har Frekhaug Fysioterapisenter som base.{' '}
            <a
              href="https://www.alver.kommune.no/artikkel/fysioterapi"
              target="_blank"
              rel="noopener noreferrer"
              className="link whitespace-nowrap"
            >
              Les mer hos Alver kommune
            </a>
          </p>
          <StaffList people={municipalStaff} />
        </div>
      </section>
    </>
  )
}

// Rows on phones, columns with larger portraits from tablet size.
function StaffList({ people }: { people: StaffMember[] }) {
  return (
    <ul className="mt-8 sm:mt-10 grid gap-x-8 gap-y-8 sm:gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {people.map((p) => (
        <li key={p.name} className="flex gap-5 sm:block">
          <div className="w-28 sm:w-full shrink-0 self-start aspect-[4/5] rounded-2xl overflow-hidden">
            {p.image ? (
              <img
                src={asset(p.image)}
                alt=""
                width={800}
                height={1036}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full bg-brand-light flex items-center justify-center">
                <Figure className="w-1/2 text-brand-logo" />
              </div>
            )}
          </div>
          <div className="min-w-0 text-base sm:mt-4">
            <h3 className="text-lg sm:text-xl font-semibold leading-snug">{p.name}</h3>
            <p className="text-brand-link font-medium">{p.title}</p>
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
