import { useEffect } from 'react'
import Alert from '../components/Alert'
import PageHero from '../components/PageHero'
import { PhoneIcon } from '../components/Icons'

export default function TryggRygg() {
  useEffect(() => {
    document.title = 'Trygg rygg – Frekhaug Fysioterapisenter'
  }, [])

  return (
    <>
      <PageHero
        title="Trygg rygg"
        subtitle="Fysiogruppe for alle som ønsker å øke styrke og bevegelighet i rygg, nakke og hofter."
        image="/images/tryggrygg_1.jpeg"
      />

      <section className="section bg-white">
        <div className="layout-narrow">
          <div className="mb-14">
            <Alert
              title="Pauset frem til påske 2027"
              message="Trygg rygg er midlertidig satt på pause og starter opp igjen etter påske 2027. Ta kontakt med Solveig for mer informasjon."
            />
          </div>

          <h2 className="h3">Hva er Trygg rygg?</h2>
          <p className="body-lg mt-4">
            Trygg rygg er en fysiogruppe som samles <strong>hver tirsdag etter kl. 18:00</strong>.
            Her trener vi under tett veiledning i små grupper med fokus på styrke- og
            bevegelighetstrening for rygg, nakke og hofter.
          </p>
          <p className="body mt-4">
            Tilbudet passer de fleste nivåer – både deg som ikke har trent før, og deg som ønsker
            tyngre trening. Gruppestørrelsen holdes liten slik at du alltid får god individuell
            oppfølging.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4">
            <img src="/images/tryggrygg_1.jpeg" alt="Trygg rygg gruppe" className="rounded-2xl w-full h-52 object-cover" />
            <img src="/images/tryggrygg_2.jpeg" alt="Trygg rygg trening" className="rounded-2xl w-full h-52 object-cover" />
          </div>

          <div className="callout mt-14">
            <h3 className="h3 mb-2">Er du interessert?</h3>
            <p className="body mb-6">
              Ta kontakt med Solveig direkte dersom du er interessert eller har spørsmål.
            </p>
            <a href="tel:+4791576181" className="btn-primary">
              <PhoneIcon className="w-4 h-4" />
              Ring Solveig: 91 57 61 81
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
