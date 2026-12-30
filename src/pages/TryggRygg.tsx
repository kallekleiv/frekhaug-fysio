import PageHero from '../components/PageHero'
import Alert from '../components/Alert'
import { PhoneIcon } from '../components/Icons'

const facts = [
  { label: 'Når', value: 'Hver tirsdag etter kl. 18:00' },
  { label: 'Gruppe', value: 'Små grupper med tett veiledning' },
  { label: 'Passer for', value: 'De fleste nivåer, med og uten treningserfaring' },
]

export default function TryggRygg() {
  return (
    <>
      <PageHero
        title="Trygg rygg"
        subtitle="Fysiogruppe for alle som ønsker å øke styrke og bevegelighet i rygg, nakke og hofter."
      />

      <section className="section bg-white">
        <div className="layout-narrow">

          <Alert
            title="Pauset frem til påske 2027"
            message="Trygg rygg er midlertidig satt på pause og starter opp igjen etter påske 2027. Ta kontakt med Solveig for mer informasjon."
          />

          <dl className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {facts.map((f) => (
              <div key={f.label} className="callout !p-5">
                <dt className="text-sm font-semibold text-sky-700">{f.label}</dt>
                <dd className="mt-1 text-base font-semibold text-sky-950">{f.value}</dd>
              </div>
            ))}
          </dl>

          <h2 className="h2 mt-14">Hva er Trygg rygg?</h2>
          <p className="body mt-4">
            Trygg rygg er en fysiogruppe som samles <strong>hver tirsdag etter kl. 18:00</strong>.
            Her trener vi under tett veiledning i små grupper med fokus på styrke- og
            bevegelighetstrening for rygg, nakke og hofter.
          </p>
          <p className="body mt-4">
            Tilbudet passer de fleste nivåer – både deg som ikke har trent før, og deg som ønsker
            tyngre trening. Gruppestørrelsen holdes liten slik at du alltid får god individuell
            oppfølging.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="photo-zoom overflow-hidden rounded-2xl">
              <img
                src="/images/tryggrygg_1.webp"
                alt="Hofteløft på matte i treningsrommet"
                width={1600}
                height={738}
                loading="lazy"
                className="w-full h-auto aspect-video object-cover"
              />
            </div>
            <div className="photo-zoom overflow-hidden rounded-2xl">
              <img
                src="/images/tryggrygg_2.webp"
                alt="Øvelse på alle fire med strakt arm og bein"
                width={1200}
                height={554}
                loading="lazy"
                className="w-full h-auto aspect-video object-cover"
              />
            </div>
          </div>

          <div className="callout mt-14 reveal">
            <h3 className="h3 mb-2">Er du interessert?</h3>
            <p className="body mb-6">
              Ta kontakt med Solveig direkte dersom du er interessert eller har spørsmål om
              programmet.
            </p>
            <a href="tel:+4791576181" className="btn-call">
              <PhoneIcon className="w-5 h-5" />
              Ring Solveig: 91 57 61 81
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
