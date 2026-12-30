import { Link } from 'react-router-dom'
import Figure from '../components/Figure'
import { clinic } from '../content/clinic'
import { privateStaff } from '../content/staff'

export default function Home() {
  return (
    <>
      <section className="bg-brand-deep text-white md:grid md:grid-cols-2">
        <div className="relative overflow-hidden flex items-center px-5 sm:px-8 py-14 md:py-24 md:min-h-[36rem] xl:pl-[calc((100vw-72rem)/2+2rem)]">
          <Figure className="absolute -right-24 -bottom-24 w-[30rem] text-white/[0.05]" />
          <div className="relative max-w-lg">
            <h1>{clinic.name}</h1>
            <p className="mt-5 text-brand-light">
              Vi holder til på Frekhaug i Alver kommune, og har god erfaring og solid kompetanse. Vi
              tilbyr timebestilling og videokonsultasjon gjennom PasientSky.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={clinic.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button bg-brand-light text-brand-deep hover:bg-white"
              >
                Bestill time
              </a>
              <a href={clinic.phoneHref} className="button border-2 border-white/40 hover:border-white">
                Ring {clinic.phone}
              </a>
            </div>
          </div>
        </div>
        <img
          src="/images/behandling.webp"
          alt="Fysioterapeut behandler en pasient"
          width={2000}
          height={1176}
          className="w-full aspect-[3/2] md:aspect-auto md:h-full object-cover object-[40%_50%]"
        />
      </section>

      <section className="bg-brand-pale">
        <div className="layout py-12 sm:py-16 grid gap-10 md:grid-cols-3">
          <div>
            <h2>Åpningstider</h2>
            <p className="mt-3">
              {clinic.hoursDays}
              <br />
              {clinic.hours}
            </p>
          </div>
          <div>
            <h2>Kontakt</h2>
            <p className="mt-3">
              <a href={clinic.phoneHref} className="link">{clinic.phone}</a>
              <br />
              <a href={'mailto:' + clinic.email} className="link">{clinic.email}</a>
            </p>
          </div>
          <div>
            <h2>Adresse</h2>
            <p className="mt-3">
              {clinic.street}, {clinic.postalCode} {clinic.city}
              <br />
              <a href={clinic.mapUrl} target="_blank" rel="noopener noreferrer" className="link">
                Vis i kart
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="layout py-14 sm:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2>Våre ansatte</h2>
          <Link to="/ansatte" className="link">Se alle ansatte</Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 sm:gap-6">
          {privateStaff
            .filter((p) => p.image)
            .map((p) => (
              <li key={p.name}>
                <img
                  src={p.image}
                  alt=""
                  width={800}
                  height={1036}
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover object-top rounded-lg"
                />
                <p className="mt-3 font-semibold leading-snug">{p.name}</p>
              </li>
            ))}
        </ul>
      </section>
    </>
  )
}
