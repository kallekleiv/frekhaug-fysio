const staff = [
  {
    name: 'Ansatt 1',
    title: 'Autorisert fysioterapeut',
    bio: 'Bred erfaring innen muskel- og skjelettlidelser, rehabilitering og idrettsskader. Spesielt opptatt av å finne rotårsaken til plagene og skape varig bedring.',
    image: 'https://placehold.co/400x400/d1fae5/065f46?text=Foto',
  },
  {
    name: 'Ansatt 2',
    title: 'Autorisert fysioterapeut',
    bio: 'Spesialisert innen ryggproblematikk og Trygg rygg-programmet. Engasjert i å gi pasienter kunnskap og verktøy slik at de kan forebygge fremtidige plager.',
    image: 'https://placehold.co/400x400/d1fae5/065f46?text=Foto',
  },
]

export default function Ansatte() {
  return (
    <>
      <section className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-emerald-400 text-sm font-semibold tracking-widest uppercase">Team</span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold text-white">Våre ansatte</h1>
          <p className="mt-6 text-emerald-100 text-xl max-w-xl mx-auto">
            Møt fagfolkene bak Frekhaug Fysioterapisenter – engasjerte og erfarne terapeuter som
            setter pasienten i sentrum.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {staff.map((person) => (
              <div
                key={person.name}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-60 object-cover"
                />
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 text-xl">{person.name}</h3>
                  <p className="text-emerald-600 text-sm font-medium mt-1">{person.title}</p>
                  <p className="text-gray-500 mt-3 text-sm leading-relaxed">{person.bio}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 bg-emerald-50 rounded-2xl p-10 text-center border border-emerald-100">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Ta kontakt med oss</h3>
            <p className="text-gray-500 mb-6">Vi svarer gjerne på spørsmål om behandling og timebestilling.</p>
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
