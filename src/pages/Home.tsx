import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ClockIcon, PhoneIcon, MapPinIcon, ChevronRightIcon } from '../components/Icons'

const BOOKING_URL = 'https://my.pasientsky.no/'

export default function Home() {
  useEffect(() => {
    document.title = 'Frekhaug Fysioterapisenter'
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="relative flex items-center py-24 lg:py-36">
        <div className="absolute inset-0">
          <img src="/images/frontpage.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-sky-950/45" />
        </div>
        <div className="layout relative">
          <div className="prose-narrow">
            <h1 className="h1 text-white mb-6">
              Velkommen til Frekhaug Fysioterapisenter
            </h1>
            <p className="body-lg text-sky-100 mb-10 max-w-xl">
              Med god erfaring og solid kompetanse tilbyr vi unik behandling tilpasset deg.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-white"
              >
                Book time gjennom PasientSky
              </a>
              <Link
                to="/trygg-rygg"
                className="btn-ghost"
              >
                Trygg rygg-program
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Info bar */}
      <section className="bg-sky-100 text-sky-900">
        <div className="layout py-4">
          <div className="flex flex-wrap justify-center md:justify-between gap-5 text-sm">
            <div className="flex items-center gap-2">
              <ClockIcon className="w-5 h-5 text-sky-400 flex-shrink-0" />
              <span>Mandag–fredag <strong>08:00–16:00</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <PhoneIcon className="w-5 h-5 text-sky-400 flex-shrink-0" />
              <a href="tel:+4756978888" className="hover:underline"><strong>56 97 88 88</strong></a>
            </div>
            <div className="flex items-center gap-2">
              <MapPinIcon className="w-5 h-5 text-sky-400 flex-shrink-0" />
              <span>Havnevegen 28, 5918 Frekhaug</span>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section bg-white">
        <div className="layout">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-sky-500 text-sm font-semibold tracking-wider uppercase">Om oss</span>
              <h2 className="h2 mt-2">Fysioterapi i Frekhaug, Alver kommune</h2>
              <p className="body-lg mt-5">
                Frekhaug Fysioterapisenter holder til på Frekhaug, i Alver kommune. Med god erfaring
                og solid kompetanse er vi i stand til å tilby våre kunder unik behandling.
              </p>
              <p className="body-lg mt-5">
                Som bedrift er vi opptatt av å ivareta dine behov som kunde. Vi jobber målrettet for
                å være gode på det vi driver med, og møter enhver utfordring med en positiv holdning.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Book en time
                </a>
                <Link
                  to="/ansatte"
                  className="text-sky-600 hover:text-sky-700 px-4 py-3 font-medium transition-colors inline-flex items-center gap-1"
                >
                  Møt teamet <ChevronRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <img
              src="/images/treningsrom.jpg"
              alt="Treningsrom ved Frekhaug Fysioterapisenter"
              className="rounded-2xl shadow-xl w-full object-cover h-96"
            />
          </div>
        </div>
      </section>
    </>
  )
}
