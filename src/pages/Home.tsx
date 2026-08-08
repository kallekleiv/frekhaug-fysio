import { Link } from 'react-router-dom'

const BOOKING_URL = 'https://pasientsky.no'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800">
        <div className="absolute inset-0">
          <img
            src="https://placehold.co/1600x900/064e3b/ecfdf5?text=Hero+bilde"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-2xl">
            <p className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-4">
              Frekhaug · Alver
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Vi hjelper deg tilbake til et aktivt liv
            </h1>
            <p className="text-emerald-100 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl">
              Frekhaug Fysioterapisenter tilbyr profesjonell fysioterapi med god erfaring og solid
              kompetanse – for deg som ønsker mer ut av kroppen.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-emerald-900 px-8 py-3.5 rounded-full font-semibold hover:bg-emerald-50 transition-colors shadow-lg"
              >
                Book time
              </a>
              <Link
                to="/trygg-rygg"
                className="border-2 border-white/70 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-white/10 transition-colors"
              >
                Trygg rygg-program
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Info bar */}
      <section className="bg-emerald-800 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap justify-center md:justify-between gap-5 text-sm">
            <div className="flex items-center gap-2">
              <ClockIcon className="w-5 h-5 text-emerald-300 flex-shrink-0" />
              <span>Mandag–fredag <strong>08:00–16:00</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <PhoneIcon className="w-5 h-5 text-emerald-300 flex-shrink-0" />
              <a href="tel:+4756978888" className="hover:underline"><strong>56 97 88 88</strong></a>
            </div>
            <div className="flex items-center gap-2">
              <MapPinIcon className="w-5 h-5 text-emerald-300 flex-shrink-0" />
              <span>Havnevegen 28, 5918 Frekhaug</span>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-emerald-600 text-sm font-semibold tracking-wider uppercase">Om oss</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                Erfaren behandling med pasienten i sentrum
              </h2>
              <p className="mt-5 text-gray-600 text-lg leading-relaxed">
                Ved Frekhaug Fysioterapisenter møter du faglig dyktige terapeuter med bred erfaring
                innen muskel- og skjelettlidelser, rehabilitering og forebygging.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Vi tar utfordringene dine på alvor og møter deg med et positivt og løsningsorientert
                fokus. Vårt mål er å gi deg den beste behandlingen tilpasset akkurat din situasjon –
                og sende deg ut med verktøy du kan bruke resten av livet.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-700 hover:bg-emerald-800 text-white px-7 py-3 rounded-full font-medium transition-colors"
                >
                  Book en time
                </a>
                <Link
                  to="/ansatte"
                  className="text-emerald-700 hover:text-emerald-800 px-4 py-3 font-medium transition-colors inline-flex items-center gap-1"
                >
                  Møt teamet
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://placehold.co/640x480/d1fae5/065f46?text=Treningsrom"
                alt="Treningsrom ved Frekhaug Fysioterapisenter"
                className="rounded-2xl shadow-xl w-full object-cover"
              />
              <div className="absolute -bottom-4 -left-4 bg-emerald-700 text-white rounded-xl px-5 py-4 shadow-lg">
                <p className="text-2xl font-bold">25+</p>
                <p className="text-emerald-200 text-sm">års erfaring</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-emerald-600 text-sm font-semibold tracking-wider uppercase">Tilbud</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900">Hva vi tilbyr</h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">
              Et bredt spekter av fysioterapitjenester – alle tilpasset deg som individ.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard
              icon={<UserIcon className="w-6 h-6" />}
              title="Individuell behandling"
              description="Tilpasset fysioterapi basert på dine spesifikke behov, med fokus på å lindre smerte og gjenopprette funksjon."
            />
            <ServiceCard
              icon={<ActivityIcon className="w-6 h-6" />}
              title="Treningsveiledning"
              description="Strukturert treningsprogram tilpasset din kropp og dine mål – enten det gjelder rehabilitering eller forebygging."
            />
            <ServiceCard
              icon={<VideoIcon className="w-6 h-6" />}
              title="Videokonsultasjon"
              description="Kan du ikke møte opp? Vi tilbyr videotime gjennom PasientSky – like effektivt fra hjemmet ditt."
            />
            <ServiceCard
              icon={<ShieldIcon className="w-6 h-6" />}
              title="Trygg rygg"
              description="Spesialisert program for deg med ryggproblemer. Strukturert og evidensbasert tilnærming til rygghelse."
              link="/trygg-rygg"
            />
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-20 bg-emerald-700">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Klar for å bestille time?</h2>
          <p className="text-emerald-100 text-lg mb-8 max-w-xl mx-auto">
            Vi bruker PasientSky for enkel og trygg timebestilling. Book, endre og avlys direkte i
            appen eller på nett – når det passer deg.
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-emerald-800 px-9 py-4 rounded-full font-semibold hover:bg-emerald-50 transition-colors shadow-lg text-lg"
          >
            Book time via PasientSky
          </a>
          <p className="mt-6 text-emerald-300 text-sm">
            Tilgjengelig i App Store og Google Play
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-emerald-600 text-sm font-semibold tracking-wider uppercase">Kontakt</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900">Finn oss</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-7">
              <ContactRow icon={<MapPinIcon className="w-5 h-5" />} label="Adresse">
                <p className="text-gray-600">Havnevegen 28<br />5918 Frekhaug</p>
                <a
                  href="https://www.google.com/maps/search/Havnevegen+28,+5918+Frekhaug"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-600 hover:text-emerald-700 text-sm font-medium mt-1 inline-block"
                >
                  Åpne i Google Maps →
                </a>
              </ContactRow>
              <ContactRow icon={<PhoneIcon className="w-5 h-5" />} label="Telefon">
                <a href="tel:+4756978888" className="text-gray-600 hover:text-emerald-700 transition-colors">
                  56 97 88 88
                </a>
              </ContactRow>
              <ContactRow icon={<MailIcon className="w-5 h-5" />} label="E-post">
                <a href="mailto:oekalle@online.no" className="text-gray-600 hover:text-emerald-700 transition-colors">
                  oekalle@online.no
                </a>
              </ContactRow>
              <ContactRow icon={<ClockIcon className="w-5 h-5" />} label="Åpningstider">
                <p className="text-gray-600">Mandag–fredag: 08:00–16:00</p>
              </ContactRow>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200 h-80 lg:h-96">
              <iframe
                src="https://maps.google.com/maps?q=Havnevegen+28,+5918+Frekhaug,+Norway&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Kart over Frekhaug Fysioterapisenter"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function ServiceCard({
  icon,
  title,
  description,
  link,
}: {
  icon: React.ReactNode
  title: string
  description: string
  link?: string
}) {
  const inner = (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all h-full">
      <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="font-semibold text-gray-900 text-lg mb-2">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
      {link && (
        <p className="mt-4 text-emerald-600 text-sm font-medium">Les mer →</p>
      )}
    </div>
  )

  if (link) {
    return <Link to={link} className="block h-full">{inner}</Link>
  }
  return inner
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div>
        <p className="font-semibold text-gray-900 text-sm mb-0.5">{label}</p>
        {children}
      </div>
    </div>
  )
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
    </svg>
  )
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  )
}

function UserIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  )
}

function ActivityIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  )
}

function VideoIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
    </svg>
  )
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  )
}
