const BOOKING_URL = 'https://pasientsky.no'

const included = [
  'Opplæring i ryggens anatomi, funksjon og vanlige plager',
  'Individuelle øvelser tilpasset ditt nivå og dine mål',
  'Teknikker for å håndtere akutt smerte og ubehag',
  'Kunnskap om belastning, hvile og gradvis opptrapping',
  'Forebygging av nye plager og tilbakefall',
  'Tett oppfølging og justering underveis i programmet',
]

export default function TryggRygg() {
  return (
    <>
      <section className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-emerald-400 text-sm font-semibold tracking-widest uppercase">Program</span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold text-white">Trygg rygg</h1>
          <p className="mt-6 text-emerald-100 text-xl max-w-2xl mx-auto leading-relaxed">
            Et strukturert program for deg med ryggsmerter – som gir deg kunnskap og verktøy til å
            leve godt med – og uten – ryggproblemer.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900">Hva er Trygg rygg?</h2>
          <p className="text-gray-600 leading-relaxed mt-4 text-lg">
            Trygg rygg er et evidensbasert program utviklet for å hjelpe deg som sliter med akutte
            eller kroniske ryggsmerter. Programmet kombinerer kunnskap om ryggplager med praktiske
            øvelser og teknikker – slik at du kan ta kontroll og komme tilbake til de aktivitetene
            du ønsker.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            Forskning viser at aktiv deltakelse og kunnskap er blant de viktigste faktorene for å
            bli bedre etter ryggplager. Trygg rygg er bygget på dette prinsippet. I stedet for å
            behandle deg som en passiv mottaker, gir vi deg verktøyene du trenger for å bli din
            egen ekspert på ryggen din.
          </p>

          <div className="mt-10 rounded-2xl overflow-hidden">
            <img
              src="https://placehold.co/800x380/d1fae5/065f46?text=Trygg+rygg"
              alt="Trygg rygg program"
              className="w-full object-cover"
            />
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-14 mb-6">Hva inngår i programmet?</h2>
          <ul className="space-y-4">
            {included.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-14 p-8 bg-emerald-50 rounded-2xl text-center border border-emerald-100">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Passer Trygg rygg for deg?</h3>
            <p className="text-gray-600 mb-7 max-w-md mx-auto">
              Ta kontakt med oss, så hjelper vi deg å avgjøre om programmet passer din situasjon og
              hva neste steg er.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-700 hover:bg-emerald-800 text-white px-8 py-3.5 rounded-full font-semibold transition-colors"
              >
                Book time
              </a>
              <a
                href="tel:+4756978888"
                className="border-2 border-emerald-700 text-emerald-700 hover:bg-emerald-100 px-8 py-3.5 rounded-full font-semibold transition-colors"
              >
                Ring oss
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
