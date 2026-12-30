import { clinic } from './content/clinic'

export const SITE_URL = 'https://www.frekhaugfysioterapisenter.no'

export type PageMeta = { path: string; title: string; description: string }

// Every page listed here is written as its own HTML file at build time and added to the sitemap.
export const pages: PageMeta[] = [
  {
    path: '/',
    title: 'Frekhaug Fysioterapisenter',
    description:
      'Fysioterapeuter på Frekhaug i Alver kommune. Ring 56 97 88 88 eller bestill time gjennom PasientSky.',
  },
  {
    path: '/trygg-rygg/',
    title: 'Trygg rygg – Frekhaug Fysioterapisenter',
    description:
      'Fysiogruppe på Frekhaug for deg som ønsker å øke styrke og bevegelighet i rygg, nakke og hofter.',
  },
  {
    path: '/ansatte/',
    title: 'Våre ansatte – Frekhaug Fysioterapisenter',
    description: 'Møt de private og kommunale fysioterapeutene ved Frekhaug Fysioterapisenter.',
  },
  {
    path: '/kontakt/',
    title: 'Kontakt oss – Frekhaug Fysioterapisenter',
    description:
      'Telefon 56 97 88 88. Havnevegen 28, 5918 Frekhaug. Åpent mandag til fredag 08:00–16:00.',
  },
]

export const notFound: PageMeta = {
  path: '/404',
  title: 'Side ikke funnet – Frekhaug Fysioterapisenter',
  description: 'Siden finnes ikke.',
}

// Addresses from the old Wix site. Google and alver.kommune.no may still link to them.
export const redirects: Record<string, string> = {
  '/about-3': '/trygg-rygg/',
  '/vare-ansatte-1': '/ansatte/',
}

export function metaFor(pathname: string): PageMeta {
  const path = pathname.replace(/\/*$/, '/')
  return pages.find((p) => p.path === path) ?? notFound
}

export const clinicJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Physiotherapy',
  name: clinic.name,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/images/og.jpg`,
  telephone: clinic.phoneHref.replace('tel:', ''),
  email: clinic.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: clinic.street,
    postalCode: clinic.postalCode,
    addressLocality: clinic.city,
    addressCountry: 'NO',
  },
  hasMap: 'https://maps.google.com/?cid=10508825296247029210',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '16:00',
  },
}
