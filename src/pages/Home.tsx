import { Link } from 'react-router-dom'
import CallButton from '../components/CallButton'
import DirectionsButton from '../components/DirectionsButton'
import BeforeYouCome from '../components/BeforeYouCome'
import { ClockIcon, MapPinIcon } from '../components/Icons'
import { clinic } from '../content/clinic'
import { privateStaff } from '../content/staff'

// React 18 does not know fetchPriority as a prop, so pass the lowercase attribute.
const highPriority = { fetchpriority: 'high' } as Record<string, string>

const address = `${clinic.street}, ${clinic.postalCode} ${clinic.city}`
const hours = `${clinic.hoursDays} ${clinic.hours}`

export default function Home() {
  const people = privateStaff.filter((p) => p.image)

  return (
    <>
      {/* Hero */}
      <section className="bg-sky-50/60 pt-8 pb-14 md:py-20">
        <div className="layout grid items-center gap-8 md:grid-cols-2 md:gap-14">
          <div>
            <h1 className="h1 text-sky-950">Fysioterapi på Frekhaug</h1>
            <p className="body mt-4 max-w-md">
              Med god erfaring og solid kompetanse tilbyr vi behandling tilpasset deg.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CallButton />
              <a
                href={clinic.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Book time
              </a>
            </div>
            <ul className="body mt-6 space-y-2">
              <li className="flex items-center gap-2">
                <ClockIcon className="h-5 w-5 flex-shrink-0 text-sky-700" />
                {hours}
              </li>
              <li className="flex items-center gap-2">
                <MapPinIcon className="h-5 w-5 flex-shrink-0 text-sky-700" />
                {address}
              </li>
            </ul>
          </div>
          <figure className="relative mx-auto w-full max-w-sm md:max-w-none">
            <img
              src="/images/inngangsparti.webp"
              alt="Den røde inngangsdøren til Frekhaug Fysioterapisenter, Havnevegen 28"
              width={1100}
              height={1467}
              className="aspect-[3/4] w-full rounded-3xl object-cover shadow-lg md:max-h-[34rem]"
              {...highPriority}
            />
            <figcaption className="absolute bottom-3 left-3 right-3 rounded-2xl bg-white/95 px-4 py-2 text-sm text-gray-700 shadow sm:right-auto">
              <span className="font-semibold text-sky-950">Se etter den røde døren</span>
              <span className="block">{address}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Staff */}
      <section className="py-14 md:py-20 reveal">
        <div className="layout">
          <h2 className="h2">Hvem du møter</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
            {people.map((p) => (
              <li key={p.name}>
                <Link
                  to="/ansatte"
                  className="group flex flex-col items-center gap-3 rounded-2xl p-2 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                >
                  {/* The portraits show the upper body, so zoom in on the face. */}
                  <span className="block h-28 w-28 overflow-hidden rounded-full shadow-sm transition-transform duration-200 motion-safe:group-hover:-translate-y-1 sm:h-36 sm:w-36">
                    <img
                      src={p.image}
                      alt=""
                      width={800}
                      height={1036}
                      loading="lazy"
                      className="h-full w-full origin-[50%_18%] scale-[1.6] object-cover object-top"
                    />
                  </span>
                  <span className="font-semibold text-sky-950">{p.name.split(' ')[0]}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link to="/ansatte" className="text-link">
              Se alle ansatte
            </Link>
          </p>
        </div>
      </section>

      {/* About */}
      <section className="bg-sky-50/60 py-14 md:py-20 reveal">
        <div className="layout grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h2">Fysioterapi i Frekhaug, Alver kommune</h2>
            <p className="body mt-5">
              Frekhaug Fysioterapisenter holder til på Frekhaug, i Alver kommune. Med god erfaring
              og solid kompetanse tilbyr vi unik behandling tilpasset deg.
            </p>
            <p className="body mt-4">
              Vi er opptatt av å ivareta dine behov. Vi jobber målrettet for å være gode på det vi
              driver med, og møter enhver utfordring med en positiv holdning.
            </p>
          </div>
          <div className="grid grid-cols-5 items-end gap-4">
            <div className="photo-zoom col-span-3 overflow-hidden rounded-2xl shadow-md">
              <img
                src="/images/behandling.webp"
                alt="Behandling hos fysioterapeut"
                width={1400}
                height={823}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="photo-zoom col-span-2 overflow-hidden rounded-2xl shadow-md">
              <img
                src="/images/venterom.webp"
                alt="Venterommet med bøker og leker"
                width={1200}
                height={768}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <BeforeYouCome />

      {/* Trygg rygg */}
      <section className="py-14 md:py-20 reveal">
        <div className="layout-narrow">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <img
              src="/images/tryggrygg_1.webp"
              alt="Trening i Trygg rygg-programmet"
              width={1600}
              height={738}
              loading="lazy"
              className="aspect-[3/2] w-full rounded-2xl object-cover sm:w-52"
            />
            <div>
              <h2 className="h3">Trygg rygg</h2>
              <p className="body mt-2">
                Trygg rygg er satt på pause og starter opp igjen etter påske 2027.
              </p>
              <Link to="/trygg-rygg" className="text-link mt-1">
                Les mer om Trygg rygg
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact strip */}
      <section className="on-dark bg-sky-950 py-14 text-white md:py-20 reveal">
        <div className="layout flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-bold">Velkommen innom</h2>
            <p className="mt-3 text-sky-100">{hours}</p>
            <p className="text-sky-100">{address}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <CallButton />
            <DirectionsButton />
          </div>
        </div>
      </section>
    </>
  )
}
