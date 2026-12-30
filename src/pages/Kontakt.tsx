import type { ReactNode } from 'react'
import PageHero from '../components/PageHero'
import { ClockIcon, MapPinIcon, MailIcon, PhoneIcon } from '../components/Icons'

export default function Kontakt() {
  return (
    <>
      <PageHero
        title="Kontakt oss"
        subtitle="Ring oss, send en e-post, eller kom innom. Vi er her mandag til fredag."
      />

      <section className="section bg-white">
        <div className="layout">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Contact details */}
            <div className="space-y-8">
              <h2 className="h3">Finn oss</h2>
              <div className="space-y-5">
                <ContactRow icon={<PhoneIcon className="w-5 h-5" />} label="Telefon">
                  <a href="tel:+4756978888" className="text-gray-600 hover:text-sky-700 transition-colors font-medium">
                    56 97 88 88
                  </a>
                  <p className="text-gray-400 text-sm mt-0.5">Mandag–fredag 08:00–16:00</p>
                </ContactRow>

                <ContactRow icon={<MapPinIcon className="w-5 h-5" />} label="Adresse">
                  <p className="text-gray-600">Havnevegen 28<br />5918 Frekhaug</p>
                  <a
                    href="https://www.google.com/maps/search/Havnevegen+28,+5918+Frekhaug"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-600 hover:text-sky-700 text-sm font-medium mt-1 inline-block"
                  >
                    Åpne i Google Maps →
                  </a>
                </ContactRow>

                <ContactRow icon={<MailIcon className="w-5 h-5" />} label="E-post">
                  <a href="mailto:oekalle@online.no" className="text-gray-600 hover:text-sky-700 transition-colors">
                    oekalle@online.no
                  </a>
                </ContactRow>

                <ContactRow icon={<ClockIcon className="w-5 h-5" />} label="Åpningstider">
                  <table className="text-gray-600 text-sm mt-1">
                    <tbody>
                      <tr>
                        <td className="pr-8 py-0.5">Mandag–fredag</td>
                        <td className="font-medium">08:00–16:00</td>
                      </tr>
                      <tr>
                        <td className="pr-8 py-0.5 text-gray-400">Lørdag–søndag</td>
                        <td className="text-gray-400">Stengt</td>
                      </tr>
                    </tbody>
                  </table>
                </ContactRow>

              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200 h-80 lg:h-full lg:min-h-96">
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

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode
  label: string
  children: ReactNode
}) {
  return (
    <div className="flex gap-4">
      <div className="icon-badge">{icon}</div>
      <div>
        <p className="font-semibold text-gray-900 text-sm mb-1">{label}</p>
        {children}
      </div>
    </div>
  )
}
