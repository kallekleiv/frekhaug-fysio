import { useEffect } from 'react'
import PageHero from '../components/PageHero'
import { PhoneIcon, MailIcon } from '../components/Icons'

type StaffMember = {
  name: string
  title: string
  bio: string
  image?: string
}

const privateStaff: StaffMember[] = [
  {
    name: 'Øystein Kallekleiv',
    title: 'Fysioterapeut · Daglig leder',
    bio: 'Øystein er daglig leder ved Frekhaug Fysioterapisenter, og har driftsavtale med Alver kommune og Helfo.',
    image: '/images/oystein_kallekleiv.jpg',
  },
  {
    name: 'Linn Erstad',
    title: 'Fysioterapeut',
    bio: 'Linn har driftsavtale med Alver kommune og Helfo.',
    image: '/images/linn_erstad.jpg',
  },
  {
    name: 'Magne Legernes',
    title: 'Fysioterapeut',
    bio: 'Magne har driftsavtale med Alver kommune og Helfo.',
    image: '/images/magne_legernes.jpg',
  },
  {
    name: 'Tora Smith',
    title: 'Fysioterapeut',
    bio: 'Tora har driftsavtale med Alver kommune og Helfo.',
    image: '/images/tora_smith.jpg',
  },
  {
    name: 'Solveig Rongevær',
    title: 'Fysioterapeut · Ansvarlig Trygg rygg',
    bio: 'Solveig er ansvarlig for Trygg rygg-programmet. Hun jobber helprivat uten avtale med Helfo på ettermiddag og kveld, og tilbyr timebestilling i PasientSky.',
  },
  {
    name: 'Ingvild Bergan Martinsen',
    title: 'Fysioterapeut · Vikar',
    bio: 'Ingvild er vikar for Tora ut året 2026, og har driftsavtale med Alver kommune og Helfo.',
  },
]

const municipalStaff: StaffMember[] = [
  {
    name: 'Hilde Sæbdal',
    title: 'Kommunal fysioterapeut',
    bio: 'Hilde jobber innenfor barnefysioterapi i kommunen.',
    image: '/images/hilde_sæbdal.jpg',
  },
  {
    name: 'Claire Thorgersen',
    title: 'Kommunal fysioterapeut',
    bio: '',
  },
  {
    name: 'Gjermund Lotsberg',
    title: 'Kommunal fysioterapeut',
    bio: '',
  },
]

export default function Ansatte() {
  useEffect(() => {
    document.title = 'Våre ansatte – Frekhaug Fysioterapisenter'
  }, [])

  return (
    <>
      <PageHero
        title="Våre ansatte"
        subtitle="Dette er fysioterapeutene som jobber ved Frekhaug Fysioterapisenter."
        image="/images/inngangsparti.jpg"
      />

      <section className="section bg-white">
        <div className="layout">
          <h2 className="h3 mb-2">Private fysioterapeuter</h2>
          <p className="body-sm mb-10">Disse er de private fysioterapeutene som jobber i Frekhaug Fysioterapisenter.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {privateStaff.map((p) => <StaffCard key={p.name} person={p} />)}
          </div>

          <div className="border-t border-gray-100 pt-16">
            <h2 className="h3 mb-2">Kommunale fysioterapeuter</h2>
            <p className="body-sm mb-10">Disse kommunale fysioterapeutene har Frekhaug Fysioterapisenter som base.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {municipalStaff.map((p) => <StaffCard key={p.name} person={p} />)}
            </div>
          </div>

          <div className="callout mt-20 text-center">
            <h3 className="h3 mb-2">Ta kontakt med oss</h3>
            <p className="body-sm mb-6">Vi svarer gjerne på spørsmål om behandling og timebestilling.</p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="tel:+4756978888" className="flex items-center gap-2 text-sky-700 hover:text-sky-800 font-semibold text-lg transition-colors">
                <PhoneIcon className="w-5 h-5" /> 56 97 88 88
              </a>
              <a href="mailto:oekalle@online.no" className="flex items-center gap-2 text-sky-700 hover:text-sky-800 font-semibold text-lg transition-colors">
                <MailIcon className="w-5 h-5" /> oekalle@online.no
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function StaffCard({ person }: { person: StaffMember }) {
  return (
    <div className="card">
      {person.image ? (
        <img src={person.image} alt={person.name} className="w-full h-56 object-cover object-[center_25%]" />
      ) : (
        <div className="w-full h-56 bg-sky-50 flex items-center justify-center">
          <span className="text-5xl font-bold text-sky-200">
            {person.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
          </span>
        </div>
      )}
      <div className="p-6">
        <h3 className="font-bold text-gray-900 text-lg">{person.name}</h3>
        <p className="text-sky-600 text-sm font-medium mt-0.5">{person.title}</p>
        {person.bio && <p className="body-sm mt-3">{person.bio}</p>}
      </div>
    </div>
  )
}
