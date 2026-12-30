import { asset } from '../asset'
import PageTitle from '../components/PageTitle'

export default function TryggRygg() {
  return (
    <>
      <PageTitle title="Trygg rygg">
        En fysiogruppe for alle som ønsker å øke styrke og bevegelighet i rygg, nakke og hofter.
      </PageTitle>

      <div className="layout py-14 sm:py-20 grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
        <div>
          <p className="flex items-center gap-4 rounded-2xl bg-amber-200 px-5 py-4 font-semibold text-amber-950">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-7 h-7 shrink-0">
              <path d="M12 1a11 11 0 100 22 11 11 0 000-22zM8 7h3v10H8zm5 0h3v10h-3z" fillRule="evenodd" />
            </svg>
            Gruppen har pause til etter påske&nbsp;2027.
          </p>
          <p className="mt-8">
            Gruppen samles hver tirsdag etter kl. 18:00. Vi trener under tett veiledning i små
            grupper, slik at du får god individuell oppfølging. Tilbudet passer de fleste nivåer,
            både deg som ikke har trent før, og deg som ønsker tyngre trening.
          </p>
          <p className="mt-6">Er du interessert eller har spørsmål? Ring gjerne Solveig!</p>
          <a href="tel:+4791576181" className="button mt-6 bg-brand-deep text-white hover:bg-brand-link">
            Ring 91 57 61 81
          </a>
        </div>

        {/* aspect-video also crops away the black bars at the sides of these photos. */}
        <div className="grid gap-5">
          <img
            src={asset('/images/tryggrygg_1.webp')}
            alt="Hofteløft på matte i treningsrommet"
            width={1600}
            height={738}
            className="w-full aspect-video object-cover rounded-2xl"
          />
          <img
            src={asset('/images/tryggrygg_2.webp')}
            alt="Øvelse på alle fire med strakt arm og bein"
            width={1200}
            height={554}
            className="w-full aspect-video object-cover rounded-2xl"
          />
        </div>
      </div>
    </>
  )
}
