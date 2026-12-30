import { clinic } from '../content/clinic'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200">
      <div className="layout py-8 text-base text-gray-600 flex flex-col gap-1 sm:flex-row sm:justify-between">
        <p>{clinic.name}</p>
        <p>
          {clinic.street}, {clinic.postalCode} {clinic.city}
        </p>
        <p>
          <a href={clinic.phoneHref} className="link">{clinic.phone}</a>
        </p>
      </div>
    </footer>
  )
}
