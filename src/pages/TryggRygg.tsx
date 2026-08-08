export default function TryggRygg() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 py-24">
        <div className="absolute inset-0">
          <img
            src="/images/tryggrygg_1.jpeg"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-emerald-400 text-sm font-semibold tracking-widest uppercase">Program</span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold text-white">Trygg rygg</h1>
          <p className="mt-6 text-emerald-100 text-xl max-w-2xl mx-auto leading-relaxed">
            Fysiogruppe for alle som ønsker å øke styrke og bevegelighet i rygg, nakke og hofter.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Status banner */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex gap-4 items-start mb-14">
            <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-amber-900">Pauset frem til påske 2027</p>
              <p className="text-amber-700 text-sm mt-1">
                Trygg rygg er midlertidig satt på pause og starter opp igjen etter påske 2027.
                Ta kontakt med Solveig for mer informasjon.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900">Hva er Trygg rygg?</h2>
          <p className="text-gray-600 leading-relaxed mt-4 text-lg">
            Trygg rygg er en fysiogruppe som samles <strong>hver tirsdag etter kl. 18:00</strong>.
            Her trener vi under tett veiledning i små grupper med fokus på styrke- og
            bevegelighetstrening for rygg, nakke og hofter.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            Tilbudet passer de fleste nivåer – både deg som ikke har trent før, og deg som ønsker
            tyngre trening. Gruppestørrelsen holdes liten slik at du alltid får god individuell
            oppfølging.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4">
            <img
              src="/images/tryggrygg_1.jpeg"
              alt="Trygg rygg gruppe"
              className="rounded-2xl w-full h-52 object-cover"
            />
            <img
              src="/images/tryggrygg_2.jpeg"
              alt="Trygg rygg trening"
              className="rounded-2xl w-full h-52 object-cover"
            />
          </div>

          <div className="mt-14 p-8 bg-emerald-50 rounded-2xl border border-emerald-100">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Er du interessert?</h3>
            <p className="text-gray-600 mb-6">
              Ta kontakt med Solveig direkte dersom du er interessert eller har spørsmål om
              programmet.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="tel:+4791576181"
                className="bg-emerald-700 hover:bg-emerald-800 text-white px-8 py-3.5 rounded-full font-semibold transition-colors inline-flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
                </svg>
                Ring Solveig: 91 57 61 81
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
