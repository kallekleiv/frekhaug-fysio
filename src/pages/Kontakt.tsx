import type { ReactNode } from 'react'
import PageHero from '../components/PageHero'
import CallButton from '../components/CallButton'
import DirectionsButton from '../components/DirectionsButton'
import { ClockIcon, MapPinIcon, MailIcon } from '../components/Icons'
import { clinic } from '../content/clinic'

export default function Kontakt() {
  return (
    <>
      <PageHero
        title="Kontakt oss"
        subtitle="Ring oss, send en e-post, eller kom innom. Vi er her mandag til fredag."
      />

      <section className="section bg-white">
        <div className="layout">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

            <div className="space-y-8">
              <div>
                <p className="text-base font-semibold text-gray-900 mb-1">Telefon</p>
                <a href={clinic.phoneHref} className="block text-4xl sm:text-5xl font-bold text-sky-950 hover:text-sky-700 transition-colors mb-4">
                  {clinic.phone}
                </a>
                <CallButton label="Ring oss" />
              </div>

              <div className="space-y-6 border-t border-gray-100 pt-8">
                <ContactRow icon={<ClockIcon className="w-5 h-5" />} label="Åpningstider">
                  <table className="text-gray-900 text-lg">
                    <tbody>
                      <tr>
                        <td className="pr-8 py-1">{clinic.hoursDays}</td>
                        <td className="font-semibold">{clinic.hours}</td>
                      </tr>
                      <tr>
                        <td className="pr-8 py-1">Lørdag–søndag</td>
                        <td className="font-semibold">Stengt</td>
                      </tr>
                    </tbody>
                  </table>
                </ContactRow>

                <ContactRow icon={<MapPinIcon className="w-5 h-5" />} label="Adresse">
                  <p className="text-gray-900 text-lg">{clinic.street}<br />{clinic.postalCode} {clinic.city}</p>
                </ContactRow>

                <ContactRow icon={<MailIcon className="w-5 h-5" />} label="E-post">
                  <a href={`mailto:${clinic.email}`} className="text-link text-lg">{clinic.email}</a>
                </ContactRow>
              </div>

              <div className="callout">
                <p className="font-semibold text-sky-950 text-lg">Vil du heller bestille time på nett?</p>
                <p className="body mt-1 mb-3">Du kan bestille time hos oss i PasientSky.</p>
                <a href={clinic.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  Bestill time i PasientSky
                </a>
              </div>
            </div>

            <figure className="card">
              <div className="photo-zoom overflow-hidden aspect-[4/3]">
                <img
                  src="/images/inngangsparti.webp"
                  alt="Inngangen til Frekhaug Fysioterapisenter med rød dør og husnummer 28"
                  width={1100}
                  height={1467}
                  className="w-full h-full object-cover object-[center_58%]"
                />
              </div>
              <figcaption className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="font-semibold text-sky-950 text-lg">Se etter den røde døren</p>
                  <p className="body">{clinic.street}, {clinic.postalCode} {clinic.city}</p>
                </div>
                <DirectionsButton />
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  )
}

function ContactRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="icon-badge">{icon}</div>
      <div>
        <p className="font-semibold text-gray-900 text-base mb-1">{label}</p>
        {children}
      </div>
    </div>
  )
}
