export const SITE = {
  name: 'Mangystau Tour 999',
  shortName: 'Mangystau 999',
  domain: 'https://mangystautour999.kz',
  tagline: '4x4 Expeditions Across Mangystau, Western Kazakhstan',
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
  hours: 'Daily, 10:00 to 20:00 (UTC+5)',
  coordinates: { lat: 43.6512, lng: 51.1536 },
  rating: {
    score: '4.8',
    count: 30,
    platforms: 'Google Maps & 2GIS',
  },
  stats: [
    { value: '2021', label: 'Operating in Aktau' },
    { value: '1,000+', label: 'Travelers hosted' },
    { value: '200+', label: '4x4 expeditions run' },
    { value: '4.8 / 5', label: 'Google & 2GIS rating' },
  ],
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
  currencies: {
    USD: { symbol: '$', rate: 1, label: 'USD' },
    EUR: { symbol: '€', rate: 0.92, label: 'EUR' },
    KZT: { symbol: '₸', rate: 500, label: 'KZT' },
  },
  nav: [
    { label: 'Tours', href: '/tours' },
    { label: '2027 Dates', href: '/departures' },
    { label: 'Locations', href: '/locations' },
    { label: 'About & Fleet', href: '/about' },
    { label: 'Reviews', href: '/reviews' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;

export function buildWhatsAppLink(message: string): string {
  return `${SITE.socials.whatsappBase}?text=${encodeURIComponent(message)}`;
}
