// ANSATTE: rediger denne filen for å endre siden "Våre ansatte".
//
// Legge til en person: kopier en blokk fra { til }, og endre teksten mellom fnuttene.
// Fjerne en person: slett hele blokken, fra { til og med },
// Bilde er valgfritt. Uten "image" vises figuren fra logoen i stedet.
// Nye bilder legges i public/images. Bruk helst bilder som er rundt 800 piksler brede.
// Lenke er valgfritt. Legg til link: { to: '/side', label: 'Tekst på lenken' } for å vise en lenke under teksten.

export type StaffMember = {
  name: string
  title: string
  bio: string
  image?: string
  link?: { to: string; label: string }
}

export const privateStaff: StaffMember[] = [
  {
    name: 'Øystein Kallekleiv',
    title: 'Fysioterapeut · Daglig leder',
    bio: 'Øystein er daglig leder ved Frekhaug Fysioterapisenter, og har driftsavtale med Alver kommune og Helfo.',
    image: '/images/oystein_kallekleiv.webp',
  },
  {
    name: 'Linn Erstad',
    title: 'Fysioterapeut',
    bio: 'Linn har driftsavtale med Alver kommune og Helfo.',
    image: '/images/linn_erstad.webp',
  },
  {
    name: 'Magne Legernes',
    title: 'Fysioterapeut',
    bio: 'Magne har driftsavtale med Alver kommune og Helfo.',
    image: '/images/magne_legernes.webp',
  },
  {
    name: 'Tora Smith',
    title: 'Fysioterapeut',
    bio: 'Tora har driftsavtale med Alver kommune og Helfo.',
    image: '/images/tora_smith.webp',
  },
  {
    name: 'Solveig Rongevær',
    title: 'Fysioterapeut · Ansvarlig Trygg rygg',
    bio: 'Solveig er ansvarlig for Trygg rygg-programmet. Hun jobber helprivat uten avtale med Helfo på ettermiddag og kveld, og tilbyr timebestilling i PasientSky.',
    link: { to: '/trygg-rygg', label: 'Les om Trygg rygg' },
  },
  {
    name: 'Ingvild Bergan Martinsen',
    title: 'Fysioterapeut · Vikar',
    bio: 'Ingvild er vikar for Tora ut året 2026, og har driftsavtale med Alver kommune og Helfo.',
  },
]

export const municipalStaff: StaffMember[] = [
  {
    name: 'Hilde Sæbdal',
    title: 'Kommunal fysioterapeut',
    bio: 'Hilde jobber innenfor barnefysioterapi i kommunen.',
    image: '/images/hilde_saebdal.webp',
  },
  {
    name: 'Claire Thorgersen',
    title: 'Kommunal fysioterapeut',
    bio: '',
  },
  {
    name: 'Gjermund Lotsberg',
    title: 'Kommunal fysioterapeut',
    bio: '',
  },
]
