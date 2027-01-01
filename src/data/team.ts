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
    role: 'Founder & Driver-Guide',
    experience: '18+ years driving, guiding since 2015',
    languages: 'Kazakh, Russian, English',
    photo: '/images/team/bauyrzhan.webp',
    bio: 'Grew up in Mangystau. Started organizing desert tours in 2015 and founded Mangystau Tour 999 in 2021. Handles route planning, fleet checks and multi-day trips.',
  },
  {
    name: 'Asylbek Abishev',
    role: 'Driver-Guide & Mechanic',
    experience: '20+ years driving & 4x4 repair',
    languages: 'Kazakh, Russian',
    photo: '/images/team/asylbek-abishev.webp',
    bio: 'Over twenty years behind the wheel. Services our 4x4s in Aktau and handles field repairs when trips go hundreds of kilometers off paved roads.',
  },
  {
    name: 'Asylbek Zhangakbayev',
    role: 'Driver-Guide & Translator',
    experience: 'Licenses B, B1, C, C1, D1, CE',
    languages: 'Kazakh, Russian',
    photo: '/images/team/asylbek-zhangakbayev.webp',
    bio: 'Licensed across six vehicle categories. Drives both northern and southern routes and translates between Kazakh and Russian.',
  },
  {
    name: 'Gabidulla Musaev',
    role: 'Driver-Guide & Camp Cook',
    experience: 'Off-road driving & field kitchen',
    languages: 'Kazakh, Russian',
    photo: '/images/team/gabidulla.webp',
    bio: 'Drives expedition vehicles and cooks hot Kazakh meals, fresh salads and moka-pot coffee at canyon camps.',
  },
  {
    name: 'Zhanbolat Mursalov',
    role: 'Driver-Guide',
    experience: 'Ustyurt & necropolis routes',
    languages: 'Kazakh, Russian',
    photo: '/images/team/zhanbolat.webp',
    bio: 'Leads routes across the Ustyurt Plateau, ancient necropolises and the Aktau ridges, explaining local customs along the drive.',
  },
  {
    name: 'Mukhtar Tulesenov',
    role: 'Driver-Guide & Local Historian',
    experience: 'Regional history & mosques',
    languages: 'Kazakh, Russian',
    photo: '/images/team/mukhtar.webp',
    bio: 'Knows the history of Western Kazakhstan, rock-cut Sufi mosques and nomadic burial sites across Mangystau.',
  },
  {
    name: 'Yerzhan Nagmanov',
    role: 'Driver-Guide, Cook & Translator',
    experience: 'English guiding & field cooking',
    languages: 'English, Kazakh, Russian',
    photo: '/images/team/yerzhan.webp',
    bio: 'Speaks English, Russian and Kazakh. Leads international solo travelers and small private groups, handling both driving and camp meals.',
  },
];
