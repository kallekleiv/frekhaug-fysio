import { asset } from '../asset'
import Figure from '../components/Figure'
import { clinic } from '../content/clinic'

export default function Home() {
  return (
    <>
      <section className="bg-brand-deep text-white md:grid md:grid-cols-2">
        <div className="relative overflow-hidden flex items-center px-5 sm:px-8 py-14 md:py-24 md:min-h-[36rem] xl:pl-[calc((100vw-72rem)/2+2rem)]">
          <Figure className="figure-in absolute -right-24 -bottom-24 w-[30rem] text-white/[0.05]" />
          <div className="relative max-w-lg">
            <h1>{clinic.name}</h1>
            <p className="mt-5 text-brand-light">
              Velkommen til oss på Frekhaug! Vi har god erfaring og solid kompetanse, og hjelper deg
              gjerne. Du kan bestille time eller videokonsultasjon i PasientSky, og du trenger ikke
              henvisning fra lege.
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
        {/* Fades once through the two extra photos and then rests on the first (see index.css). */}
        <div className="relative overflow-hidden aspect-[3/2] rounded-tl-[4rem] md:aspect-auto md:rounded-tl-[9rem]">
          <img
            src={asset('/images/behandling.webp')}
            alt="Fysioterapeut behandler en pasient"
            width={2000}
            height={1176}
            className="absolute inset-0 w-full h-full object-cover object-[40%_50%]"
          />
          <img
            src={asset('/images/behandling_kne.webp')}
            alt=""
            width={1800}
            height={1100}
            loading="lazy"
            className="hero-photo-2 absolute inset-0 w-full h-full object-cover object-[45%_50%]"
          />
          <img
            src={asset('/images/behandling_arm.webp')}
            alt=""
            width={1800}
            height={1014}
            loading="lazy"
            className="hero-photo-3 absolute inset-0 w-full h-full object-cover object-[55%_50%]"
          />
        </div>
      </section>

      <section className="bg-brand-pale flex-grow">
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
    </>
  )
}
