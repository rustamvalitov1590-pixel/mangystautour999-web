export const SITE = {
  name: 'Mangystau Tour 999',
  shortName: 'Mangystau Tour 999',
  domain: 'https://mangystautour999.kz',
  tagline: '4x4 Tours Across Mangystau from Aktau',
  foundedYear: 2021,
  guidingSince: 2015,
  phoneDisplay: '+7 700 90 999 86',
  phoneRaw: '+77009099986',
  whatsappNumber: '77009099986',
  email: 'mangystautour999@gmail.com',
  address: '130000, Aktau, 15 microdistrict, building 28, Kazakhstan',
  city: 'Aktau',
  region: 'Mangystau Region',
  country: 'Kazakhstan',
  hours: 'Daily, 10:00 to 20:00 (Aktau time, UTC+5)',
  coordinates: { lat: 43.6512, lng: 51.1536 },
  rating: {
    score: '4.8',
    count: 30,
    platforms: 'Google Maps and 2GIS',
  },
  socials: {
    instagram: 'https://www.instagram.com/mangystau_tour_999',
    telegram: 'https://t.me/+77009099986',
    whatsappBase: 'https://wa.me/77009099986',
  },
  partners: [
    'Aston Hotel Aktau',
    'Holiday Inn Aktau Seaside',
    'Grand Hotel Victory',
    'Hotel Rahat',
    'Zheruiyk Hotel',
  ],
  nav: [
    { label: 'Tours', href: '/tours' },
    { label: '2027 Dates', href: '/departures' },
    { label: 'Places', href: '/locations' },
    { label: 'Team & Fleet', href: '/about' },
    { label: 'Reviews', href: '/reviews' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;

export function buildWhatsAppLink(message: string): string {
  return `${SITE.socials.whatsappBase}?text=${encodeURIComponent(message)}`;
}
