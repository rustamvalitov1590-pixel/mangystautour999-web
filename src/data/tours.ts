export interface DayPlan {
  day: number;
  title: string;
  route: string;
  description: string;
  meals: string;
  overnight: string;
  note?: string;
}

export interface OneDayRoute {
  id: number;
  name: string;
  stops: string;
  priceUsd: number;
  distance: string;
  description: string;
  meals: string;
  note?: string;
}

export interface Tour {
  slug: string;
  days: number;
  nights: number;
  name: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  badge?: string;
  formats: ('Private' | 'Group')[];
  season: string;
  distance: string;
  heroImage: string;
  heroAlt: string;
  cardImage: string;
  summary: string;
  overview: string[];
  highlights: string[];
  locationSlugs: string[];
  pricing: {
    groupPerPerson?: number;
    privateGuided3: number;
    privateUnguided3?: number;
    privateUnguided4?: number;
    note: string;
  };
  itinerary: DayPlan[];
  oneDayRoutes?: OneDayRoute[];
  includedPrivate: string[];
  includedGroup?: string[];
  notIncluded: string[];
}

export const TOURS: Tour[] = [
  {
    slug: '7-day',
    days: 7,
    nights: 6,
    name: '7-Day Full Mangystau Expedition',
    shortTitle: '7-Day Expedition',
    seoTitle: '7-Day Mangystau 4x4 Tour: Bozzhyra, Karynzharyk & Tuzbair (2027)',
    seoDescription:
      'Complete 7-day, 6-night 4x4 desert expedition from Aktau covering 15 landmarks and 1,510 km: Zhygylgan, Torysh, Tuzbair, Karynzharyk and Bozzhyra. Group from $1,120.',
    badge: 'Most Complete',
    formats: ['Group', 'Private'],
    season: 'March to November',
    distance: '810 km paved + 700 km off-road',
    heroImage: '/images/hero/bozzhyra-hero.webp',
    heroAlt: 'White chalk spires of Bozzhyra canyon on the 7-day Mangystau 4x4 expedition',
    cardImage: '/images/tours/7-day.webp',
    summary:
      'The complete loop across Mangystau: 15 major sites from Cape Zhygylgan on the Caspian coast to the remote Karynzharyk salt basin and all three levels of Bozzhyra.',
    overview: [
      'Seven days and six nights give you enough time to reach remote corners of the Ustyurt Plateau without rushing. The route covers 810 km on paved roads and 700 km on desert tracks, linking coastal cliffs, underground mosques, salt flats and chalk canyons.',
      'Nights are spent in individual expedition tents (doubles available for couples) with self-inflating mattresses, clean sleeping bags and a separate toilet tent. Private bookings can substitute one night in a traditional yurt at Kogez ethnic village.',
    ],
    highlights: [
      'Cape Zhygylgan (Fallen Earth)',
      'Kapamsay Chalk Canyon',
      'Shakpak-Ata Underground Mosque (10th to 13th c.)',
      'Torysh Valley of Stone Spheres',
      'Kok-Kala Jurassic Clays',
      'Mount Sherkala',
      'Airakty Valley of Castles',
      'Karaman-Ata Underground Mosque',
      'Ybykty-Sai Porous Gorge',
      'Tuzbair Salt Flat (Lower Viewpoint)',
      'Onere Salt Lake',
      'Karynzharyk Depression',
      'Tuyesu Sand Dunes',
      'Kyzylkup (Tiramisu Hills)',
      'Mount Bokty & Bozzhyra (Upper, Middle & Lower Levels)',
    ],
    locationSlugs: [
      'kapamsay',
      'shakpak-ata',
      'torysh',
      'airakty',
      'ybykty-sai',
      'tuzbair',
      'tuyesu',
      'kyzylkup',
      'mount-bokty',
      'bozzhyra',
      'kogez',
    ],
    pricing: {
      groupPerPerson: 1120,
      privateGuided3: 3360,
      privateUnguided3: 2940,
      privateUnguided4: 4200,
      note: 'Group tours run 3 to 4 guests per 4x4 (max 15 guests). Solo group rate if only 1 traveler joins is $300/day; for 2 travelers, $160/person/day.',
    },
    itinerary: [
      {
        day: 1,
        title: 'Caspian Cliffs & Rock-Cut Mosque',
        route: 'Aktau -> Zhygylgan -> Kapamsay -> Shakpak-Ata',
        description:
          'Pickup at 09:00 from your Aktau hotel or the airport. Walk the rim of Cape Zhygylgan, a massive limestone collapse overlooking the Caspian Sea. Stop at the Kapamsay chalk gorge viewpoint before exploring the 10th to 13th century chambers of Shakpak-Ata underground mosque.',
        meals: 'Light lunch and freshly cooked camp dinner.',
        overnight: 'Tent camp in Kapamsay Canyon.',
        note: 'Mosque dress code: women need a headscarf and a long skirt or dress; men need long trousers and a cap.',
      },
      {
        day: 2,
        title: 'Stone Spheres & Valley of Castles',
        route: 'Torysh -> Kok-Kala -> Sherkala -> Airakty',
        description:
          'Walk among giant spherical rock concretions in Torysh, visit the colored Jurassic clays of Kok-Kala, and circle yurt-shaped Mount Sherkala. Finish at the limestone towers of Airakty Valley for sunset.',
        meals: 'Camp breakfast, lunch outdoors or at a local cafe, cafe dinner.',
        overnight:
          'Tent camp at Airakty. Private tours can opt for a yurt at Kogez ethnic village (+$30/person shared or +$100 private VIP yurt for two, dinner and breakfast included).',
      },
      {
        day: 3,
        title: 'Porous Gorge & White Salt Flats',
        route: 'Karaman-Ata -> Ybykty-Sai -> Tuzbair',
        description:
          'Descend into the subterranean rooms of Karaman-Ata mosque, then walk the wind-carved limestone walls of Ybykty-Sai Gorge. Drive onto the lower shelf of the Tuzbair salt flat in late afternoon light.',
        meals: 'Breakfast, light lunch and camp dinner.',
        overnight: 'Tent camp at lower Tuzbair.',
        note: 'Mosque dress code applies at Karaman-Ata.',
      },
      {
        day: 4,
        title: 'Deep Desert to Karynzharyk',
        route: 'Onere -> Karynzharyk Depression',
        description:
          'Stop by the steppe lake near Onere before pushing south into the Karynzharyk Depression, one of the most isolated salt basins in western Kazakhstan. Afternoon walks along the salt pan rim facing the Three Brothers mesas.',
        meals: 'Breakfast, lunch in Zhanaozen or outdoors, camp dinner.',
        overnight: 'Tent camp overlooking Karynzharyk.',
      },
      {
        day: 5,
        title: 'Sahara Dunes & Tiramisu Hills',
        route: 'Tuyesu Dunes -> Kyzylkup (Tiramisu)',
        description:
          'Cross the edge of the Tuyesu sand massif (30 km long and 12 km wide), then drive to the red-and-white chalk and iron bands of Kyzylkup Canyon for golden hour photography.',
        meals: 'Breakfast, light lunch and camp dinner.',
        overnight: 'Tent camp at Kyzylkup.',
      },
      {
        day: 6,
        title: 'Mount Bokty & Lower Bozzhyra',
        route: 'Mount Bokty -> Bozzhyra (Middle & Lower Levels)',
        description:
          'Photograph the layered mesa of Mount Bokty (featured on the 1,000 tenge banknote), then descend into the middle and lower terraces of Bozzhyra beneath 250-meter chalk spires.',
        meals: 'Breakfast, light lunch and camp dinner.',
        overnight: 'Tent camp in lower Bozzhyra.',
        note: 'Mount Bokty is skipped during or immediately after rain because the clay track becomes impassable.',
      },
      {
        day: 7,
        title: 'Upper Bozzhyra Rim & Return to Aktau',
        route: 'Bozzhyra Upper Viewpoints -> Tuyesu -> Zhanaozen -> Aktau',
        description:
          'Sunrise walk and breakfast at camp, followed by both upper rim viewpoints over Bozzhyra Fangs. Return drive takes about four hours: two hours to Zhanaozen for cafe lunch, then two hours to your Aktau hotel or airport.',
        meals: 'Camp breakfast and cafe lunch in Zhanaozen.',
        overnight: 'Drop-off in Aktau (hotel or airport).',
      },
    ],
    includedPrivate: [
      'Air-conditioned 4x4 vehicle with experienced local driver (window seat for every guest)',
      'Round-trip Aktau airport or hotel transfers',
      'English-speaking guide on the guided fare (up to 3 guests; guide sits in the 4th passenger seat)',
      'Single or double tents, self-inflating mattresses, clean sleeping bags, pillows, camp tables, chairs and separate toilet tent',
      '3 meals per day (excluding Day 1 breakfast and final day dinner) plus 1 to 1.5 L bottled water/day, tea and moka-pot coffee',
      'Vegetarian and dietary-restricted meal options on request',
      'Mandatory travel insurance and site entry tickets',
    ],
    includedGroup: [
      'Air-conditioned 4x4 vehicles (3 to 4 guests per vehicle) with 12 V charging for phones and power banks',
      'Full camp kit: individual tent (or double for couples), self-inflating mat, clean sleeping bag, toilet tent and portable shower on select vehicles',
      '3 meals per day (excluding Day 1 breakfast and final day dinner), bottled water, tea and coffee',
      'English-speaking guide included for groups over 6 guests (for smaller groups, optional guide is $60/day split among guests)',
      'Mandatory travel insurance and site entry tickets',
    ],
    notIncluded: [
      'Kazakhstan visa, domestic and international flights to Aktau, and Aktau hotels ($20 to $30/night budget to 4-star)',
      'Optional Kogez yurt stay on private tours ($30/person shared yurt or $100 private VIP yurt for 2, dinner and breakfast included)',
      'Personal toiletries, optional medical insurance, tips and souvenirs',
      'Emergency guesthouse stay in severe storms ($30 to $50/person/night with meals)',
    ],
  },
  {
    slug: '6-day',
    days: 6,
    nights: 5,
    name: '6-Day Northern & Southern Loop',
    shortTitle: '6-Day Private Loop',
    seoTitle: '6-Day Private Mangystau 4x4 Tour from Aktau: Zhygylgan to Bozzhyra',
    seoDescription:
      'Private 6-day, 5-night 4x4 tour across Mangystau covering 1,235 km: Zhygylgan, Shakpak-Ata, Torysh, Airakty, Tuzbair, Kyzylkup and Bozzhyra. From $2,520 per vehicle.',
    formats: ['Private'],
    season: 'March to November',
    distance: '890 km paved + 345 km off-road',
    heroImage: '/images/fleet/night-camp.webp',
    heroAlt: 'Mangystau Tour 999 off-road vehicles parked at desert camp at twilight',
    cardImage: '/images/locations/tuzbair.webp',
    summary:
      'Covers nearly every landmark of the 7-day circuit, skipping only the far southern Karynzharyk detour to save 275 km of desert driving while keeping coastal cliffs and full Bozzhyra access.',
    overview: [
      'Built for private parties who want both the northern Caspian coast (Zhygylgan, Shakpak-Ata, Kapamsay) and the southern chalk canyons (Tuzbair, Kyzylkup, Bozzhyra) in six days.',
      'Your vehicle covers 890 km of highway and 345 km off-road at a steady pace with sunrise and sunset stops at camp.',
    ],
    highlights: [
      'Cape Zhygylgan & Shakpak-Ata Underground Mosque',
      'Kapamsay Chalk Canyon',
      'Torysh Stone Spheres, Kok-Kala & Mount Sherkala',
      'Airakty Valley of Castles',
      'Ybykty-Sai Gorge & Karaman-Ata Mosque',
      'Tuzbair Salt Flats',
      'Mount Bokty & Kyzylkup Tiramisu Hills',
      'Bozzhyra Upper, Middle & Lower Levels',
      'Tuyesu Dunes & Karagiye Depression (-132 m)',
    ],
    locationSlugs: [
      'kapamsay',
      'shakpak-ata',
      'torysh',
      'airakty',
      'ybykty-sai',
      'tuzbair',
      'kyzylkup',
      'mount-bokty',
      'bozzhyra',
      'tuyesu',
    ],
    pricing: {
      privateGuided3: 2880,
      privateUnguided3: 2520,
      privateUnguided4: 3600,
      note: 'With 3 guests on the guided fare, the cost works out to $160 per person per day ($140 unguided for 3; $150 unguided for 4).',
    },
    itinerary: [
      {
        day: 1,
        title: 'Zhygylgan Coast & Shakpak-Ata',
        route: 'Aktau -> Zhygylgan -> Shakpak-Ata -> Kapamsay',
        description:
          'Pickup from Aktau hotel or airport. Walk the collapsed floor of Cape Zhygylgan to see fossil tracks, visit rock-cut Shakpak-Ata mosque, and drive to the Kapamsay canyon rim.',
        meals: 'Lunch and dinner outdoors or at a cafe.',
        overnight: 'Tent camp at Kapamsay Canyon.',
        note: 'Mosque dress code required at Shakpak-Ata.',
      },
      {
        day: 2,
        title: 'Torysh, Kok-Kala & Airakty',
        route: 'Torysh -> Kok-Kala -> Sherkala -> Airakty',
        description:
          'Explore the Valley of Stone Balls at Torysh, colored clay cliffs of Kok-Kala and yurt-shaped Mount Sherkala. Arrive at Airakty castles before sunset.',
        meals: 'Breakfast, lunch and dinner outdoors or at a cafe.',
        overnight: 'Tent camp at Airakty.',
      },
      {
        day: 3,
        title: 'Ybykty-Sai Gorge & Tuzbair Salt Pan',
        route: 'Ybykty-Sai -> Karaman-Ata -> Tuzbair',
        description:
          'Walk through the honeycombed walls of Ybykty-Sai, visit Karaman-Ata underground mosque, and descend to the lower shelf of Tuzbair salt flat.',
        meals: 'Breakfast, lunch and dinner.',
        overnight: 'Tent camp at lower Tuzbair or optional yurt stay at Kogez (+$30/person).',
        note: 'Mosque dress code required at Karaman-Ata.',
      },
      {
        day: 4,
        title: 'Mount Bokty & Kyzylkup Hills',
        route: 'Mount Bokty -> Kyzylkup (Tiramisu)',
        description:
          'Morning photo stop at isolated Mount Bokty, followed by afternoon walks across the red-and-white chalk ridges of Kyzylkup.',
        meals: 'Breakfast, lunch and camp dinner.',
        overnight: 'Tent camp at Kyzylkup.',
        note: 'Mount Bokty is bypassed after rain due to slick clay soil.',
      },
      {
        day: 5,
        title: 'Full Bozzhyra Canyon Immersion',
        route: 'Bozzhyra Upper Viewpoints -> Middle & Lower Canyon',
        description:
          'Start on the two upper rim viewpoints above the Fangs, then descend via the middle overlook to pitch camp on the white canyon floor.',
        meals: 'Breakfast, lunch and camp dinner.',
        overnight: 'Tent camp in lower Bozzhyra.',
      },
      {
        day: 6,
        title: 'Tuyesu Dunes, Karagiye & Aktau',
        route: 'Zhanaozen -> Tuyesu Dunes -> Karagiye Depression -> Aktau',
        description:
          'Visit the golden Tuyesu sand dunes, take lunch in Zhanaozen, stop at the Karagiye Depression rim (-132 m below sea level) and return to Aktau by evening.',
        meals: 'Camp breakfast and cafe lunch in Zhanaozen.',
        overnight: 'Drop-off in Aktau.',
      },
    ],
    includedPrivate: [
      'Private 4x4 vehicle with experienced local driver (4 passenger seats; up to 3 guests with English-speaking guide, or 4 unguided)',
      'Round-trip Aktau hotel or airport transfers',
      'Full camping equipment: tents, inflatable mats, sleeping bags, pillows and separate toilet tent',
      '3 meals per day (except Day 1 breakfast and Day 6 dinner), drinking water, tea and coffee',
      'Mandatory travel insurance and site entry tickets',
    ],
    notIncluded: [
      'Kazakhstan visa, flights to Aktau and Aktau hotels',
      'Optional shared yurt at Kogez ethnic village ($30/person incl. dinner & breakfast)',
      'Personal toiletries, medical insurance, tips and emergency storm guesthouses',
    ],
  },
  {
    slug: '5-day',
    days: 5,
    nights: 4,
    name: '5-Day Classic Mangystau Circuit',
    shortTitle: '5-Day Classic Circuit',
    seoTitle: '5-Day Mangystau Jeep Tour (2027): Bozzhyra, Tuzbair, Torysh & Airakty',
    seoDescription:
      '5-day, 4-night 4x4 tour from Aktau across 12 landmarks (1,244 km): Torysh, Sherkala, Airakty, Tuzbair, Kyzylkup, Bozzhyra and Tuyesu Dunes. Group from $800.',
    badge: 'Best Balance',
    formats: ['Group', 'Private'],
    season: 'March to November',
    distance: '923 km paved + 321 km off-road',
    heroImage: '/images/tours/5-day.webp',
    heroAlt: 'Chalk ridges and desert tracks on the 5-day Mangystau circuit',
    cardImage: '/images/tours/5-day.webp',
    summary:
      'Our most popular balance of time and coverage: 12 headline sites including Torysh, Sherkala, Airakty, Tuzbair, Kyzylkup, full Bozzhyra and Tuyesu Dunes in 5 days.',
    overview: [
      'Five days hit every major geological formation in Mangystau with four unhurried nights under the steppe sky. You cover 923 km on roads and 321 km off-road, with dedicated sunrise and sunset windows at Airakty, Tuzbair, Kyzylkup and Bozzhyra.',
      'Available both as scheduled 2027 open group departures ($800 per person) and private 4x4 expeditions on any dates you choose.',
    ],
    highlights: [
      'Torysh Valley of Balls & Kok-Kala',
      'Mount Sherkala & Airakty Valley of Castles',
      'Ybykty-Sai Gorge & Karaman-Ata Mosque',
      'Tuzbair Salt Flats',
      'Mount Bokty & Kyzylkup Tiramisu Canyon',
      'Bozzhyra (2 Upper Viewpoints + Middle & Lower Levels)',
      'Tuyesu Sand Dunes & Karagiye Depression',
    ],
    locationSlugs: [
      'torysh',
      'airakty',
      'ybykty-sai',
      'tuzbair',
      'mount-bokty',
      'kyzylkup',
      'bozzhyra',
      'tuyesu',
    ],
    pricing: {
      groupPerPerson: 800,
      privateGuided3: 2400,
      privateUnguided3: 2100,
      privateUnguided4: 3000,
      note: '19 confirmed 2027 group dates from March through November. Private tours depart any day.',
    },
    itinerary: [
      {
        day: 1,
        title: 'Torysh Spheres & Airakty Castles',
        route: 'Aktau -> Torysh -> Kok-Kala -> Sherkala -> Airakty',
        description:
          '09:30 pickup from your Aktau hotel. Explore the stone spheres of Torysh, Jurassic clay walls of Kok-Kala, Mount Sherkala and sunset spires at Airakty.',
        meals: 'Lunch and dinner outdoors or at a local cafe.',
        overnight: 'Tent camp at Airakty.',
      },
      {
        day: 2,
        title: 'Ybykty-Sai, Karaman-Ata & Tuzbair',
        route: 'Ybykty-Sai -> Karaman-Ata -> Tuzbair Salt Flat',
        description:
          'Morning walk in porous Ybykty-Sai Gorge, visit Karaman-Ata underground mosque, then drive to the lower shelf of Tuzbair salt flat.',
        meals: 'Breakfast, lunch and dinner.',
        overnight: 'Group tours camp at lower Tuzbair; private tours may opt for Kogez yurts (+$30/person shared or +$100 VIP yurt).',
        note: 'Mosque dress code applies at Karaman-Ata.',
      },
      {
        day: 3,
        title: 'Mount Bokty & Kyzylkup Canyon',
        route: 'Zhanaozen -> Mount Bokty -> Kyzylkup (Tiramisu)',
        description:
          'Hot cafe lunch in Zhanaozen (or picnic outdoors on request), then afternoon stops at Mount Bokty and the red-and-white striped hills of Kyzylkup.',
        meals: 'Breakfast, cafe lunch and camp dinner.',
        overnight: 'Tent camp at Kyzylkup.',
      },
      {
        day: 4,
        title: 'Bozzhyra Upper, Middle & Lower',
        route: 'Bozzhyra Rim -> Lower Canyon Floor',
        description:
          'Full day dedicated to Bozzhyra: walk both upper rim overlooks, stop at the middle terrace and pitch tents below the towering limestone Fangs.',
        meals: 'Breakfast, lunch and camp dinner.',
        overnight: 'Tent camp in lower Bozzhyra.',
      },
      {
        day: 5,
        title: 'Tuyesu Dunes & Karagiye Return',
        route: 'Tuyesu Sand Dunes -> Zhanaozen -> Karagiye -> Aktau',
        description:
          'Morning walk across Tuyesu sand dunes, lunch in Zhanaozen, final stop at the Karagiye Depression overlook (-132 m) and evening return to Aktau.',
        meals: 'Camp breakfast and lunch in Zhanaozen.',
        overnight: 'Drop-off in Aktau.',
      },
    ],
    includedPrivate: [
      'Air-conditioned 4x4 vehicle and driver (window seat for every guest)',
      'Aktau airport transfers and English-speaking guide (on guided fare)',
      'Tents, self-inflating mattresses, sleeping bags, tables, chairs and toilet tent',
      '3 meals per day (excluding Day 1 breakfast and Day 5 dinner), bottled water, tea and coffee',
      'Mandatory travel insurance and entry tickets',
    ],
    includedGroup: [
      'Air-conditioned 4x4 vehicles (3 to 4 guests/car) with 12 V device charging',
      'Full camping kit and separate toilet tent',
      '3 meals per day (excluding Day 1 breakfast and Day 5 dinner), bottled water, tea and coffee',
      'English-speaking guide included for groups over 6 ($60/day shared for smaller groups)',
      'Mandatory travel insurance and entry tickets',
    ],
    notIncluded: [
      'Kazakhstan visa, flights and Aktau hotels',
      'Yurt stays (excluded on group tours; optional $30/person on private tours)',
      'Personal toiletries, optional medical insurance, tips and souvenirs',
    ],
  },
  {
    slug: '4-day',
    days: 4,
    nights: 3,
    name: '4-Day Salt Flats & Bozzhyra Private Tour',
    shortTitle: '4-Day Private Tour',
    seoTitle: '4-Day Private Mangystau 4x4 Tour: Torysh, Tuzbair & Bozzhyra',
    seoDescription:
      'Private 4-day, 3-night Mangystau off-road tour covering 1,244 km: Torysh, Sherkala, Airakty, Ybykty-Sai, Tuzbair, Bozzhyra and Kyzylkup. From $1,680 per vehicle.',
    formats: ['Private'],
    season: 'March to November',
    distance: '923 km paved + 321 km off-road',
    heroImage: '/images/tours/4-day.webp',
    heroAlt: 'Limestone valleys and salt flats on the 4-day private Mangystau tour',
    cardImage: '/images/tours/4-day.webp',
    summary:
      'Fits both the Tuzbair salt flat and full Bozzhyra upper/lower canyon exploration into four tight days without sacrificing camp nights in the desert.',
    overview: [
      'Designed for private groups on a 4-day window who still want Tuzbair salt flats in addition to Torysh, Airakty, Kyzylkup and Bozzhyra.',
      'Three nights in the steppe (Airakty, Tuzbair and lower Bozzhyra) with optional yurt night at Kogez ethnic village.',
    ],
    highlights: [
      'Torysh Stone Spheres & Kok-Kala',
      'Mount Sherkala & Airakty Castles',
      'Ybykty-Sai Gorge & Karaman-Ata Mosque',
      'Tuzbair Lower Salt Flat',
      'Bozzhyra Upper, Middle & Lower Levels',
      'Mount Bokty & Kyzylkup Tiramisu Hills',
    ],
    locationSlugs: ['torysh', 'airakty', 'ybykty-sai', 'tuzbair', 'bozzhyra', 'mount-bokty', 'kyzylkup'],
    pricing: {
      privateGuided3: 1920,
      privateUnguided3: 1680,
      privateUnguided4: 2400,
      note: 'Private 4x4 only. Depart any day from your Aktau hotel or airport at 09:30.',
    },
    itinerary: [
      {
        day: 1,
        title: 'Torysh, Sherkala & Airakty',
        route: 'Aktau -> Torysh -> Kok-Kala -> Sherkala -> Airakty',
        description:
          '09:30 pickup in Aktau. Explore the stone spheres of Torysh, Kok-Kala clay gorge and Mount Sherkala before setting up camp at Airakty Valley of Castles.',
        meals: 'Lunch and dinner outdoors or at a cafe.',
        overnight: 'Tent camp in Airakty.',
      },
      {
        day: 2,
        title: 'Ybykty-Sai, Karaman-Ata & Tuzbair',
        route: 'Airakty -> Ybykty-Sai -> Karaman-Ata -> Tuzbair',
        description:
          'Walk Ybykty-Sai Gorge, tour the rock-cut rooms of Karaman-Ata mosque, and drive onto the lower salt crust of Tuzbair.',
        meals: 'Breakfast, lunch and dinner.',
        overnight: 'Tent camp at Tuzbair or optional yurt (+$30/person shared or +$100 private VIP yurt for 2).',
        note: 'Mosque dress code applies at Karaman-Ata.',
      },
      {
        day: 3,
        title: 'Bozzhyra Upper to Lower Floor',
        route: 'Tuzbair -> Bozzhyra Upper, Middle & Lower Levels',
        description:
          'Visit both upper viewpoints above the white Fangs, then descend via the middle overlook to camp on the lower canyon floor.',
        meals: 'Breakfast, lunch and camp dinner.',
        overnight: 'Tent camp in lower Bozzhyra.',
      },
      {
        day: 4,
        title: 'Mount Bokty, Kyzylkup & Aktau',
        route: 'Bozzhyra -> Mount Bokty -> Kyzylkup -> Zhanaozen -> Aktau',
        description:
          'Morning light at Mount Bokty (weather permitting) and Kyzylkup striped hills, cafe lunch in Zhanaozen, and evening arrival in Aktau.',
        meals: 'Camp breakfast and cafe lunch in Zhanaozen.',
        overnight: 'Drop-off in Aktau.',
      },
    ],
    includedPrivate: [
      'Private 4x4 vehicle with driver and airport/hotel transfers',
      'English-speaking guide on guided fare (up to 3 guests)',
      'Tents, self-inflating mats, sleeping bags, pillows and separate toilet tent',
      'Full board (excluding Day 1 breakfast and Day 4 dinner), drinking water, tea and coffee',
      'Mandatory travel insurance and site entry tickets',
    ],
    notIncluded: [
      'Visa, flights, Aktau hotels and optional yurt upgrades ($30 shared / $100 VIP)',
      'Personal toiletries, medical insurance, tips and storm guesthouse stays',
    ],
  },
  {
    slug: '3-day',
    days: 3,
    nights: 2,
    name: '3-Day Bozzhyra & Castles Express',
    shortTitle: '3-Day Express',
    seoTitle: '3-Day Mangystau 4x4 Tour (2027): Bozzhyra, Airakty & Torysh',
    seoDescription:
      '3-day, 2-night Mangystau jeep tour from Aktau (880 km): Torysh stone balls, Sherkala, Airakty, Bozzhyra Fangs, Mount Bokty and Kyzylkup. Group from $480.',
    badge: 'Popular Short Trip',
    formats: ['Group', 'Private'],
    season: 'March to November',
    distance: '724 km paved + 156 km off-road',
    heroImage: '/images/tours/3-day.webp',
    heroAlt: 'Bozzhyra canyon cliffs and desert camp on the 3-day Mangystau tour',
    cardImage: '/images/tours/3-day.webp',
    summary:
      'Ideal long-weekend expedition: 880 km covering Torysh, Sherkala, Airakty Valley of Castles, Bozzhyra upper and lower canyon, Mount Bokty and Kyzylkup.',
    overview: [
      'Our highest-frequency group route with 26 scheduled departures across 2027 (March to November). Three days and two nights pack Mangystau’s signature formations into a compact loop from Aktau.',
      'Private bookings can swap Night 1’s tent camp at Airakty for a shared or VIP yurt at Kogez ethnic village.',
    ],
    highlights: [
      'Torysh Valley of Stone Balls',
      'Kok-Kala Gorge & Mount Sherkala',
      'Airakty Valley of Castles (Night 1 camp)',
      'Bozzhyra Mars Panorama & Dragon Crest',
      'Bozzhyra Lower Canyon & Fangs Hike (Night 2 camp)',
      'Mount Bokty & Kyzylkup Tiramisu Hills',
    ],
    locationSlugs: ['torysh', 'airakty', 'bozzhyra', 'mount-bokty', 'kyzylkup', 'kogez'],
    pricing: {
      groupPerPerson: 480,
      privateGuided3: 1440,
      privateUnguided3: 1260,
      privateUnguided4: 1800,
      note: '26 scheduled 2027 group dates at $480/person. Private 4x4 departs any day.',
    },
    itinerary: [
      {
        day: 1,
        title: 'Torysh, Sherkala & Airakty Sunset',
        route: 'Aktau -> Torysh -> Kok-Kala -> Sherkala -> Airakty',
        description:
          'Private pickup at 09:30; group meetup by 10:00 at your Aktau hotel or airport. Walk Torysh stone spheres, stop at Kok-Kala, lunch at a local cafe, photograph Mount Sherkala and drive off-road to Airakty.',
        meals: 'Lunch and dinner with drinks.',
        overnight: 'Tent camp at Airakty (private option: Kogez yurt +$30/person shared or +$100 VIP yurt for 2).',
      },
      {
        day: 2,
        title: 'Bozzhyra Rim & Lower Canyon Camp',
        route: 'Airakty -> Mars Panorama -> Dragon Crest -> Lower Bozzhyra',
        description:
          'Short morning ridge hike at Airakty, pack camp and drive to Bozzhyra. Visit Mars Panorama and Dragon Crest viewpoints above the plateau before descending to pitch camp on the canyon floor.',
        meals: 'Breakfast, outdoor lunch and camp dinner.',
        overnight: 'Tent camp in lower Bozzhyra.',
      },
      {
        day: 3,
        title: 'Fangs Walk, Bokty & Kyzylkup',
        route: 'Bozzhyra Fangs -> Mount Bokty -> Kyzylkup -> Aktau',
        description:
          'Morning walk up to the Bozzhyra Fangs viewpoint, stop at Mount Bokty (dry weather only) and explore Kyzylkup Canyon. Lunch in Zhanaozen or en route, returning to Aktau by evening.',
        meals: 'Camp breakfast and lunch.',
        overnight: 'Drop-off in Aktau.',
      },
    ],
    includedPrivate: [
      'Private air-conditioned 4x4 with local driver and airport transfers',
      'English-speaking guide on guided fare (up to 3 guests)',
      'Individual/double tents, self-inflating mats, sleeping bags, tables, chairs and toilet tent',
      '3 meals per day (except Day 1 breakfast and Day 3 dinner), water, tea and coffee',
      'Mandatory travel insurance and entry tickets',
    ],
    includedGroup: [
      'Air-conditioned 4x4 vehicles (3 guests/car standard; up to 4 in peak weeks) with 12 V charging',
      'Full camping gear and separate toilet tent',
      '3 meals per day (except Day 1 breakfast and Day 3 dinner), water, tea and coffee',
      'English-speaking guide included for groups over 6 ($60/day split for smaller groups)',
      'Mandatory travel insurance and entry tickets',
    ],
    notIncluded: [
      'Kazakhstan visa, flights and Aktau hotels',
      'Yurt stays (excluded on group tours; optional on private tours)',
      'Personal toiletries, medical insurance, tips and emergency storm lodging',
    ],
  },
  {
    slug: '2-day',
    days: 2,
    nights: 1,
    name: '2-Day Overnight Bozzhyra & Airakty',
    shortTitle: '2-Day Overnight',
    seoTitle: '2-Day Private Mangystau 4x4 Tour: Torysh, Airakty & Bozzhyra',
    seoDescription:
      'Private 2-day, 1-night Mangystau jeep tour from Aktau (900 to 1,000 km): Torysh, Sherkala, Airakty overnight camp or yurt, Bozzhyra upper rim and Kyzylkup. From $840.',
    formats: ['Private'],
    season: 'March to November',
    distance: '900 to 1,000 km total',
    heroImage: '/images/locations/bozzhyra.webp',
    heroAlt: 'Upper viewpoint over Bozzhyra cliffs on the 2-day Mangystau tour',
    cardImage: '/images/locations/airakty.webp',
    summary:
      'Two focused days and one night in Airakty (tent or Kogez yurt) pairing northern Torysh and Sherkala with southern Bozzhyra upper viewpoints and Kyzylkup.',
    overview: [
      'If you only have a weekend in Aktau, this private overnight loop connects both halves of Mangystau: stone spheres and castle cliffs on Day 1, followed by the upper Bozzhyra viewpoints, Kyzylkup and Mount Bokty on Day 2.',
      'Note that plateau temperatures at Bozzhyra can differ from coastal Aktau by 10 to 15 °C, so pack a warm windproof layer even in summer.',
    ],
    highlights: [
      'Torysh Valley of Stone Balls (up to 4 m concretions)',
      'Kok-Kala Gorge & Mount Sherkala',
      'Airakty Valley of Castles overnight',
      'Optional Kogez Ethnovillage yurt stay with showers',
      'Bozzhyra Two Upper Viewpoints',
      'Kyzylkup (Tiramisu) & Mount Bokty',
    ],
    locationSlugs: ['torysh', 'airakty', 'kogez', 'bozzhyra', 'kyzylkup', 'mount-bokty'],
    pricing: {
      privateGuided3: 960,
      privateUnguided3: 840,
      privateUnguided4: 1200,
      note: 'Private 4x4 vehicle only. Optional Kogez yurt: $30/person shared or $100 VIP yurt for two (dinner and breakfast included).',
    },
    itinerary: [
      {
        day: 1,
        title: 'Torysh, Sherkala & Airakty Night Camp',
        route: 'Aktau -> Torysh -> Kok-Kala -> Sherkala -> Airakty',
        description:
          'Meet your driver (and guide if booked) at 09:30 in Aktau. Explore the stone spheres of Torysh, stop at Kok-Kala and Mount Sherkala, then follow off-road tracks into Airakty Valley of Castles.',
        meals: 'Light lunch, dinner and next-morning breakfast outdoors or at a cafe.',
        overnight: 'Tent camp under the stars or optional yurt at Kogez ethnic camp ($30 shared / $100 VIP for two, showers & cafe on site).',
      },
      {
        day: 2,
        title: 'Bozzhyra Upper Rim, Kyzylkup & Bokty',
        route: 'Airakty -> Bozzhyra (2 Upper Viewpoints) -> Kyzylkup -> Bokty -> Aktau',
        description:
          'Drive 600 to 650 km loop to the upper Bozzhyra overlooks, continue to the layered chalk-and-iron hills of Kyzylkup and Mount Bokty (dry weather only), and return to Aktau in the evening.',
        meals: 'Breakfast and light refreshments outdoors or at a cafe.',
        overnight: 'Drop-off in Aktau.',
      },
    ],
    includedPrivate: [
      'Private 4x4 vehicle with driver and round-trip Aktau airport/hotel transfers',
      'English-speaking guide on guided fare (up to 3 guests)',
      'Tent, sleeping bag, soft mattress, pillow and separate toilet tent',
      'Full board (excluding Day 1 breakfast and Day 2 dinner), water, tea and coffee',
      'Mandatory travel insurance and site entry tickets',
    ],
    notIncluded: [
      'Optional Kogez yurt ($30/person shared or $100 private VIP yurt for 2)',
      'Kazakhstan visa, flights, Aktau hotels, personal toiletries, tips and emergency storm lodging ($20 to $50/night)',
    ],
  },
  {
    slug: '1-day',
    days: 1,
    nights: 0,
    name: '1-Day Private 4x4 Excursions (6 Routes)',
    shortTitle: '1-Day Tours (6 Routes)',
    seoTitle: '1-Day Mangystau Jeep Tours from Aktau: 6 Private 4x4 Routes from $360',
    seoDescription:
      'Choose from 6 private 1-day 4x4 routes from Aktau (up to 4 guests per vehicle): Bozzhyra, Kyzylkup, Tuzbair salt flat, Torysh, Airakty or Beket-Ata. From $360/car.',
    badge: '6 Custom Routes',
    formats: ['Private'],
    season: 'March to November (Year-round weather permitting)',
    distance: '300 to 685 km depending on route',
    heroImage: '/images/tours/1-day.webp',
    heroAlt: 'Torysh Valley of Stone Balls visited on Route 1 of the 1-day Mangystau jeep tour',
    cardImage: '/images/tours/1-day.webp',
    summary:
      'Six distinct private day trips from Aktau in a 4x4 (up to 4 passengers): choose Bozzhyra & Kyzylkup, Torysh & Airakty, Tuzbair salt flat, or the underground mosques.',
    overview: [
      'Short on time in Aktau? Book a whole 4x4 vehicle for up to four travelers and pick the exact corridor that matches your interests, from the 300 km Ybykty-Sai canyon run to the 650 km Bozzhyra and Beket-Ata circuit.',
      'All day trips start with hotel pickup at 09:30 and include site entry tickets. An English-speaking guide (+$60/day) and round-trip airport transfers (+$20) can be added to any route.',
    ],
    highlights: [
      'Route 1: Torysh, Kok-Kala, Sherkala & Airakty ($360)',
      'Route 2: Zhygylgan, Shakpak-Ata Mosque & Kapamsay ($360)',
      'Route 3: Karagiye, Shopan-Ata, Beket-Ata & Bozzhyra ($390)',
      'Route 4: Tuzbair Lower Salt Flat & Chalk Cliffs ($360)',
      'Route 5: Karagiye, Bozzhyra Rim, Kyzylkup & Bokty ($390)',
      'Route 6: Ybykty-Sai Porous Gorge & Karaman-Ata Mosque ($360)',
    ],
    locationSlugs: ['torysh', 'airakty', 'kapamsay', 'shakpak-ata', 'bozzhyra', 'tuzbair', 'kyzylkup', 'mount-bokty', 'ybykty-sai'],
    pricing: {
      privateGuided3: 420,
      privateUnguided3: 360,
      privateUnguided4: 360,
      note: 'Base price covers the entire 4x4 for up to 4 guests ($360 on Routes 1, 2, 4, 6; $390 on Routes 3 & 5). Optional English-speaking guide: +$60/day (max 3 guests with guide). Round-trip airport transfer: +$20.',
    },
    itinerary: [],
    oneDayRoutes: [
      {
        id: 1,
        name: 'Route 1: Stone Balls & Valley of Castles',
        stops: 'Aktau -> Torysh -> Kok-Kala -> Mount Sherkala -> Airakty -> Aktau',
        priceUsd: 360,
        distance: '513 km paved + 172 km off-road',
        description:
          'Depart Aktau at 09:30. Walk the giant stone spheres of Torysh formed in the ancient Tethys Ocean, cross Kok-Kala clay gorge, stop at Mount Sherkala and finish among the chalk towers of Airakty.',
        meals: 'Light refreshments and drinks outdoors or at a local cafe.',
      },
      {
        id: 2,
        name: 'Route 2: Fallen Earth & Coastal Mosque',
        stops: 'Aktau -> Cape Zhygylgan -> Shakpak-Ata Mosque -> Kapamsay Canyon -> Aktau',
        priceUsd: 360,
        distance: '300 to 350 km total',
        description:
          'Start at the collapsed limestone amphitheater of Cape Zhygylgan by the Caspian Sea, then visit the 10th-century rock-cut Shakpak-Ata mosque and Kapamsay chalk gorge.',
        meals: 'Light refreshments and drinks outdoors or at a cafe.',
        note: 'Mosque dress code: head covering and long skirt/dress for women; long trousers and cap for men.',
      },
      {
        id: 3,
        name: 'Route 3: Sacred Mosques & Bozzhyra Rim',
        stops: 'Aktau -> Karagiye -> Shopan-Ata -> Beket-Ata -> Bozzhyra (2 Upper Viewpoints)',
        priceUsd: 390,
        distance: '600 to 650 km total',
        description:
          'Pause above the Karagiye Depression (-132 m), visit Mangystau’s two major pilgrimage mosques (Shopan-Ata and Beket-Ata), and finish at two upper viewpoints over Bozzhyra.',
        meals: 'Light refreshments and drinks outdoors or at a cafe.',
        note: 'Mosque dress code applies at Shopan-Ata and Beket-Ata.',
      },
      {
        id: 4,
        name: 'Route 4: Tuzbair Salt Flat & White Escarpment',
        stops: 'Aktau -> Tuzbair Lower Salt Flat & Cliffs -> Aktau',
        priceUsd: 360,
        distance: '520 km total',
        description:
          'Descend onto the lower basin of the Tuzbair salt flat beneath the blinding white Ustyurt cliffs for ridge walks, photography and a desert picnic.',
        meals: 'Light refreshments and drinks outdoors or at a cafe.',
      },
      {
        id: 5,
        name: 'Route 5: Bozzhyra, Tiramisu Hills & Bokty',
        stops: 'Aktau -> Karagiye -> Bozzhyra (2 Upper Viewpoints) -> Kyzylkup -> Mount Bokty',
        priceUsd: 390,
        distance: '600 km total',
        description:
          'Our top single-day landscape circuit: Karagiye Depression overlook, two upper panoramas of Bozzhyra, the red-and-white chalk bands of Kyzylkup and isolated Mount Bokty.',
        meals: 'Light refreshments and drinks outdoors or at a cafe.',
        note: 'Mount Bokty is skipped during or immediately after rain due to clay ground.',
      },
      {
        id: 6,
        name: 'Route 6: Porous Gorge & Karaman-Ata',
        stops: 'Aktau -> Ybykty-Sai Gorge -> Karaman-Ata Underground Mosque -> Aktau',
        priceUsd: 360,
        distance: '300 km total',
        description:
          'Shortest drive from Aktau: walk the lace-patterned limestone walls of Ybykty-Sai Canyon and explore the underground halls of Karaman-Ata mosque.',
        meals: 'Light refreshments and drinks.',
        note: 'Mosque dress code applies at Karaman-Ata.',
      },
    ],
    includedPrivate: [
      'Private 4x4 vehicle with experienced local driver (up to 4 guests)',
      'Hotel pickup in Aktau at 09:30 and evening return',
      'Entry tickets to all stops on the chosen route',
    ],
    notIncluded: [
      'Optional English-speaking guide (+$60/day; reduces passenger seats to 3)',
      'Optional round-trip Aktau airport transfer (+$20)',
      'Visa, flights, Aktau hotels, personal expenses and tips',
    ],
  },
];

export function getTourBySlug(slug: string): Tour | undefined {
  return TOURS.find((t) => t.slug === slug);
}

export const PRACTICAL_NOTES = {
  packing: [
    'Sunscreen, polarized sunglasses and a sun hat or cap',
    'Loose, breathable daytime layers plus a warm fleece or windproof jacket (plateau nights drop 10 to 15 °C below Aktau)',
    'Sturdy closed-toe shoes with grippy soles for loose chalk and gravel',
    'Personal toiletries, towel, wet wipes, basic first-aid kit, headlamp/torch and phone charger',
    'Soft bag or backpack up to 40 L (larger suitcases stay free at your hotel or our Aktau office)',
  ],
  policies: [
    {
      title: 'Luggage Limit (40 L)',
      text: 'Each 4x4 carries tents, mattresses, kitchen gear and drinking water. Bring a soft bag up to 40 L; extra suitcases are stored free at our Aktau office.',
    },
    {
      title: 'Zero Alcohol Policy',
      text: 'Out of respect for local traditions and our drivers and guides, alcohol is not served or consumed during tours.',
    },
    {
      title: 'Fitness & Terrain',
      text: 'Stops involve short uphill and downhill walks on uneven chalk and sand. No technical hiking skills are required; tell us in advance about mobility or dietary needs.',
    },
    {
      title: 'Severe Weather Plan',
      text: 'If storms, heavy rain or gale winds make tent camping unsafe, the crew moves to a nearby village guesthouse ($30 to $50/person/night with dinner and breakfast, paid separately).',
    },
    {
      title: 'Power & Charging',
      text: '12 V charging for phones and power banks is standard in every vehicle. Request 220 V inverter access in advance for drone or camera batteries.',
    },
  ],
};
