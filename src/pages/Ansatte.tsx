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
  return (
    <>
      <section className="relative bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 py-24">
        <div className="absolute inset-0">
          <img
            src="/images/inngangsparti.jpg"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-emerald-400 text-sm font-semibold tracking-widest uppercase">Team</span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold text-white">Våre ansatte</h1>
          <p className="mt-6 text-emerald-100 text-xl max-w-xl mx-auto">
            Dette er fysioterapeutene som jobber ved Frekhaug Fysioterapisenter.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Private */}
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Private fysioterapeuter</h2>
          <p className="text-gray-500 mb-10">
            Disse er de private fysioterapeutene som jobber i Frekhaug Fysioterapisenter.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {privateStaff.map((person) => (
              <StaffCard key={person.name} person={person} />
            ))}
          </div>

          {/* Municipal */}
          <div className="border-t border-gray-100 pt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Kommunale fysioterapeuter</h2>
            <p className="text-gray-500 mb-10">
              Disse kommunale fysioterapeutene har Frekhaug Fysioterapisenter som base.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {municipalStaff.map((person) => (
                <StaffCard key={person.name} person={person} />
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="mt-20 bg-emerald-50 rounded-2xl p-10 text-center border border-emerald-100">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Ta kontakt med oss</h3>
            <p className="text-gray-500 mb-6">
              Vi svarer gjerne på spørsmål om behandling og timebestilling.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a
                href="tel:+4756978888"
                className="flex items-center gap-2 text-emerald-700 hover:text-emerald-800 font-semibold text-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
                </svg>
                56 97 88 88
              </a>
              <a
                href="mailto:oekalle@online.no"
                className="flex items-center gap-2 text-emerald-700 hover:text-emerald-800 font-semibold text-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                oekalle@online.no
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
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {person.image ? (
        <img
          src={person.image}
          alt={person.name}
          className="w-full h-56 object-cover object-top"
        />
      ) : (
        <div className="w-full h-56 bg-emerald-50 flex items-center justify-center">
          <span className="text-5xl font-bold text-emerald-200">
            {person.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
          </span>
        </div>
      )}
      <div className="p-6">
        <h3 className="font-bold text-gray-900 text-lg">{person.name}</h3>
        <p className="text-emerald-600 text-sm font-medium mt-0.5">{person.title}</p>
        {person.bio && (
          <p className="text-gray-500 mt-3 text-sm leading-relaxed">{person.bio}</p>
        )}
      </div>
    </div>
  )
}
