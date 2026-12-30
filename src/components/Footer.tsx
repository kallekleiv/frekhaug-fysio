import { clinic } from '../content/clinic'
import Figure from './Figure'

export default function Footer() {
  return (
    <footer className="bg-brand-deep text-white">
      <div className="layout py-10 text-base flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p className="flex items-center gap-2 font-semibold">
          <Figure className="w-8 h-8 text-brand-logo" />
          {clinic.name}
        </p>
        <p>
          {clinic.street}, {clinic.postalCode} {clinic.city}
        </p>
        <p>
          <a href={clinic.phoneHref} className="underline decoration-brand-logo decoration-2 underline-offset-4 hover:decoration-white">
            {clinic.phone}
          </a>
        </p>
      </div>
    </footer>
  )
}
