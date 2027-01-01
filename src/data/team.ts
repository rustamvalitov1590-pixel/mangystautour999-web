export interface TeamMember {
  name: string;
  role: string;
  experience: string;
  languages: string;
  photo: string;
  bio: string;
}

export const TEAM: TeamMember[] = [
  {
    name: 'Bauyrzhan Utebayev',
    role: 'Founder & Lead Driver-Guide',
    experience: '18+ years driving · Guiding since 2015',
    languages: 'Kazakh, Russian, English',
    photo: '/images/team/bauyrzhan.webp',
    bio: 'Born and raised in Mangystau, Bauyrzhan began leading desert trips in 2015 and founded Mangystau Tour 999 in 2021. He oversees route safety, fleet maintenance and custom multi-day expedition logistics.',
  },
  {
    name: 'Asylbek Abishev',
    role: 'Driver-Guide & Lead Mechanic',
    experience: '20+ years off-road & mechanics',
    languages: 'Kazakh, Russian',
    photo: '/images/team/asylbek-abishev.webp',
    bio: 'With over two decades behind the wheel and deep mechanical skill, Asylbek keeps our 4x4 vehicles dependable hundreds of kilometers from the nearest workshop.',
  },
  {
    name: 'Asylbek Zhangakbayev',
    role: 'Driver-Guide & Translator',
    experience: 'Categories B, B1, C, C1, D1, CE',
    languages: 'Kazakh, Russian',
    photo: '/images/team/asylbek-zhangakbayev.webp',
    bio: 'Holds full commercial and heavy-vehicle driving licenses across six categories. Known for calm off-road navigation and clear communication across northern and southern loops.',
  },
  {
    name: 'Gabidulla Musaev',
    role: 'Driver-Guide & Field Chef',
    experience: 'Expedition driving & Kazakh camp kitchen',
    languages: 'Kazakh, Russian',
    photo: '/images/team/gabidulla.webp',
    bio: 'Combines steady off-road driving with open-fire camp cooking, preparing fresh salads, hot Kazakh dishes and moka-pot coffee right at canyon campsites.',
  },
  {
    name: 'Zhanbolat Mursalov',
    role: 'Driver-Guide',
    experience: 'Ustyurt & necropolis specialist',
    languages: 'Kazakh, Russian',
    photo: '/images/team/zhanbolat.webp',
    bio: 'Specializes in the Ustyurt escarpments, ancient Mangystau necropolises and the colored Aktau ridges, sharing local customs and nomadic history along the way.',
  },
  {
    name: 'Mukhtar Tulesenov',
    role: 'Driver-Guide & Regional Historian',
    experience: 'Mangystau history & cultural heritage',
    languages: 'Kazakh, Russian',
    photo: '/images/team/mukhtar.webp',
    bio: 'Deeply versed in the history of Western Kazakhstan, Sufi underground mosques and Mangystau folklore, turning every stop into a grounded historical briefing.',
  },
  {
    name: 'Yerzhan Nagmanov',
    role: 'Driver-Guide, Chef & English Translator',
    experience: 'Trilingual guiding & field catering',
    languages: 'English, Kazakh, Russian',
    photo: '/images/team/yerzhan.webp',
    bio: 'Fluent in English, Russian and Kazakh, Yerzhan handles driving, guiding and camp cooking for international solo travelers, couples and small private groups.',
  },
];
