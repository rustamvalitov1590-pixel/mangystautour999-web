export interface Review {
  id: string;
  author: string;
  initials: string;
  tour: string;
  date: string;
  rating: number;
  languageNote?: string;
  text: string;
  originalText?: string;
}

export const REVIEWS: Review[] = [
  {
    id: 'akhil-nair',
    author: 'Akhil Nair',
    initials: 'AN',
    tour: 'Multi-Day Tours (Twice in 2026)',
    date: '28 May 2026',
    rating: 5,
    text: 'I have taken tours with Mangystau Tour 999 twice this year and both trips were outstanding. Easily the most memorable journey I have done. I recommend this team to anyone visiting the Mangystau Region.',
  },
  {
    id: 'chloe',
    author: 'Chloe',
    initials: 'CH',
    tour: 'Multi-Day 4x4 Jeep Tour',
    date: '24 May 2026',
    rating: 5,
    text: 'Every detail was taken care of from start to finish. The camp food was very tasty, the 4x4 vehicle was clean and comfortable, and the crew made the entire trip effortless. Highly recommend.',
  },
  {
    id: 'krupa-kamdar',
    author: 'Krupa Kamdar',
    initials: 'KK',
    tour: '1-Day Tour (Bozzhyra)',
    date: '19 May 2026',
    rating: 5,
    text: 'We booked a day trip to Bozzhyra with an English-speaking driver-guide. Pickup was right on time, he knew all the best viewpoints, stopped whenever we wanted photos, and kept the long drive friendly and engaging.',
  },
  {
    id: 'anna-di-muro',
    author: 'Anna di Muro',
    initials: 'AM',
    tour: '3-Day / 2-Night Tour',
    date: '15 May 2026',
    rating: 5,
    languageNote: 'Translated from Italian',
    text: 'Before heading to Kazakhstan we compared several local operators for a reliable 3-day, 2-night Mangystau tour. Mangystau Tour 999 stood out for strong reviews and fair direct pricing. We made the right choice and came away completely satisfied.',
    originalText:
      'Prima di partire per il Kazakistan avevamo fatto una ricerca su internet per un buon ed affidabile Tour di 3 giorni e 2 notti in Mangystau. Mangystau Tour 999 aveva ottime recensioni e prezzi abbordabili, e non abbiamo sbagliato nella nostra scelta, siamo rimaste super soddisfatte. Consigliatissimo!',
  },
  {
    id: 'anna-leticia',
    author: 'Anna Leticia de Oliveira Cestari',
    initials: 'AL',
    tour: '3-Day / 2-Night Tour',
    date: '12 May 2026',
    rating: 5,
    languageNote: 'Translated from Italian',
    text: 'From our very first WhatsApp message until our departure flight to Astana, the team looked after us at every step. Clear organization, honest prices and an itinerary that went well beyond what we expected.',
    originalText:
      'Siamo state assistite dal primo nostro contatto su WhatsApp fino alla nostra partenza per Astana. Le nostre aspettative sono andate oltre i nostri programmi.',
  },
];
