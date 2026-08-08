import { useEffect, useState } from 'react'
import PageHero from '../components/PageHero'
import { ClockIcon, MapPinIcon, MailIcon, CalendarIcon, CheckIcon, PhoneIcon } from '../components/Icons'

// Sign up at formspree.io, create a form, and replace YOUR_FORM_ID with your form's ID
const FORMSPREE_ID = 'YOUR_FORM_ID'

type FormStatus = 'idle' | 'sending' | 'sent' | 'error'

export default function Kontakt() {
  useEffect(() => {
    document.title = 'Kontakt oss – Frekhaug Fysioterapisenter'
  }, [])

  const [status, setStatus] = useState<FormStatus>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    const data = new FormData(e.currentTarget)
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('sent')
        ;(e.target as HTMLFormElement).reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageHero
        title="Kontakt oss"
        subtitle="Ring oss, send en melding, eller kom innom. Vi er her mandag til fredag."
      />

      <section className="section bg-white">
        <div className="layout">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Left: info + map */}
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

                <ContactRow icon={<CalendarIcon className="w-5 h-5" />} label="Timebestilling">
                  <a
                    href="https://my.pasientsky.no/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-600 hover:text-sky-700 transition-colors"
                  >
                    Book time via PasientSky →
                  </a>
                </ContactRow>
              </div>

              <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200 h-64">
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

            {/* Right: form */}
            <div>
              <h2 className="h3 mb-6">Send oss en melding</h2>

              {status === 'sent' ? (
                <div className="callout text-center">
                  <div className="w-12 h-12 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center mx-auto mb-4">
                    <CheckIcon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">Meldingen er sendt!</h3>
                  <p className="text-gray-500">Vi tar kontakt med deg så snart vi kan.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="form-label">
                      Navn <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="name" name="name" type="text" required
                      placeholder="Ola Nordmann"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="form-label">Telefon</label>
                    <input
                      id="phone" name="phone" type="tel"
                      placeholder="900 00 000"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="form-label">
                      E-post <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="email" name="email" type="email" required
                      placeholder="ola@eksempel.no"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="form-label">
                      Melding <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      id="message" name="message" required rows={5}
                      placeholder="Hva kan vi hjelpe deg med?"
                      className="form-textarea"
                    />
                  </div>

                  {status === 'error' && (
                    <p className="text-red-500 text-sm">
                      Noe gikk galt. Prøv igjen eller ring oss på 56 97 88 88.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-sky-400 text-white py-3.5 rounded-xl font-semibold transition-colors"
                  >
                    {status === 'sending' ? 'Sender...' : 'Send melding'}
                  </button>
                </form>
              )}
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
  icon: React.ReactNode
  label: string
  children: React.ReactNode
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
