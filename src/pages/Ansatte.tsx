import PageHero from '../components/PageHero'
import StaffCard from '../components/StaffCard'
import CallButton from '../components/CallButton'
import { MailIcon } from '../components/Icons'
import { clinic } from '../content/clinic'
import { privateStaff, municipalStaff } from '../content/staff'

export default function Ansatte() {
  return (
    <>
      <PageHero
        title="Våre ansatte"
        subtitle="Dette er fysioterapeutene som jobber ved Frekhaug Fysioterapisenter."
      />

      <section className="section bg-white">
        <div className="layout">
          <h2 className="h3 mb-2">Private fysioterapeuter</h2>
          <p className="body mb-8">Disse er de private fysioterapeutene som jobber i Frekhaug Fysioterapisenter.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {privateStaff.map((p) => <StaffCard key={p.name} person={p} />)}
          </div>

          <div className="border-t border-gray-100 mt-14 md:mt-20 pt-14 md:pt-20 reveal">
            <h2 className="h3 mb-2">Kommunale fysioterapeuter</h2>
            <p className="body mb-8">Disse kommunale fysioterapeutene har Frekhaug Fysioterapisenter som base.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {municipalStaff.map((p) => <StaffCard key={p.name} person={p} />)}
            </div>
            <a
              href="https://www.alver.kommune.no/artikkel/fysioterapi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link mt-4"
            >
              Les mer hos Alver kommune
            </a>
          </div>

          <div className="callout mt-14 md:mt-20 text-center reveal">
            <h3 className="h3 mb-2">Ta kontakt med oss</h3>
            <p className="body mb-6">Vi svarer gjerne på spørsmål om behandling og timebestilling.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
              <CallButton />
              <a href={`mailto:${clinic.email}`} className="text-link text-lg">
                <MailIcon className="w-5 h-5" /> {clinic.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
