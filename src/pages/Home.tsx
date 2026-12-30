import { clinic } from '../content/clinic'

export default function Home() {
  return (
    <div className="page">
      <div className="max-w-2xl">
        <h1>{clinic.name}</h1>
        <p className="mt-5">
          Vi holder til på Frekhaug i Alver kommune, og har god erfaring og solid kompetanse. Vi
          tilbyr timebestilling og videokonsultasjon gjennom PasientSky.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href={clinic.bookingUrl} target="_blank" rel="noopener noreferrer" className="button">
            Bestill time
          </a>
          <p>
            eller ring <a href={clinic.phoneHref} className="link">{clinic.phone}</a>
          </p>
        </div>
      </div>

      <img
        src="/images/behandling.webp"
        alt="Fysioterapeut behandler en pasient"
        width={2000}
        height={1176}
        className="mt-12 sm:mt-16 w-full aspect-[3/2] sm:aspect-[2/1] object-cover rounded-md"
      />

      <div className="mt-12 sm:mt-16 grid gap-10 sm:grid-cols-3">
        <section>
          <h2>Åpningstider</h2>
          <p className="mt-2">
            {clinic.hoursDays}
            <br />
            {clinic.hours}
          </p>
        </section>
        <section>
          <h2>Kontakt</h2>
          <p className="mt-2">
            <a href={clinic.phoneHref} className="link">{clinic.phone}</a>
            <br />
            <a href={`mailto:${clinic.email}`} className="link">{clinic.email}</a>
          </p>
        </section>
        <section>
          <h2>Adresse</h2>
          <p className="mt-2">
            {clinic.street}, {clinic.postalCode} {clinic.city}
            <br />
            <a href={clinic.mapUrl} target="_blank" rel="noopener noreferrer" className="link">
              Vis i kart
            </a>
          </p>
        </section>
      </div>
    </div>
  )
}
