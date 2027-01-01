export interface Departure {
  id: string;
  tourSlug: '3-day' | '5-day' | '7-day';
  tourLabel: string;
  days: number;
  start: string;
  end: string;
  month: 'Mar' | 'Apr' | 'May' | 'Jun' | 'Jul' | 'Aug' | 'Sep' | 'Oct' | 'Nov';
  year: number;
  priceUsd: number;
  status: 'Open';
}

const RAW_7DAY: [string, string, Departure['month']][] = [
  ['25 Mar', '31 Mar', 'Mar'],
  ['6 Apr', '12 Apr', 'Apr'],
  ['16 Apr', '22 Apr', 'Apr'],
  ['4 May', '10 May', 'May'],
  ['18 May', '24 May', 'May'],
  ['25 May', '31 May', 'May'],
  ['1 Jun', '7 Jun', 'Jun'],
  ['15 Jun', '21 Jun', 'Jun'],
  ['7 Jul', '13 Jul', 'Jul'],
  ['25 Jul', '31 Jul', 'Jul'],
  ['5 Aug', '11 Aug', 'Aug'],
  ['21 Aug', '27 Aug', 'Aug'],
  ['6 Sep', '12 Sep', 'Sep'],
  ['22 Sep', '28 Sep', 'Sep'],
  ['6 Oct', '12 Oct', 'Oct'],
  ['13 Oct', '19 Oct', 'Oct'],
];

const RAW_5DAY: [string, string, Departure['month']][] = [
  ['13 Mar', '17 Mar', 'Mar'],
  ['21 Mar', '25 Mar', 'Mar'],
  ['6 Apr', '10 Apr', 'Apr'],
  ['26 Apr', '30 Apr', 'Apr'],
  ['1 May', '5 May', 'May'],
  ['15 May', '19 May', 'May'],
  ['27 May', '31 May', 'May'],
  ['6 Jun', '10 Jun', 'Jun'],
  ['20 Jun', '24 Jun', 'Jun'],
  ['8 Jul', '12 Jul', 'Jul'],
  ['22 Jul', '26 Jul', 'Jul'],
  ['5 Aug', '9 Aug', 'Aug'],
  ['18 Aug', '22 Aug', 'Aug'],
  ['23 Aug', '27 Aug', 'Aug'],
  ['8 Sep', '12 Sep', 'Sep'],
  ['22 Sep', '26 Sep', 'Sep'],
  ['6 Oct', '10 Oct', 'Oct'],
  ['20 Oct', '24 Oct', 'Oct'],
  ['1 Nov', '5 Nov', 'Nov'],
];

const RAW_3DAY: [string, string, Departure['month']][] = [
  ['15 Mar', '17 Mar', 'Mar'],
  ['28 Mar', '30 Mar', 'Mar'],
  ['3 Apr', '5 Apr', 'Apr'],
  ['13 Apr', '15 Apr', 'Apr'],
  ['27 Apr', '29 Apr', 'Apr'],
  ['1 May', '3 May', 'May'],
  ['15 May', '17 May', 'May'],
  ['29 May', '31 May', 'May'],
  ['5 Jun', '7 Jun', 'Jun'],
  ['12 Jun', '14 Jun', 'Jun'],
  ['19 Jun', '21 Jun', 'Jun'],
  ['24 Jun', '26 Jun', 'Jun'],
  ['3 Jul', '5 Jul', 'Jul'],
  ['17 Jul', '19 Jul', 'Jul'],
  ['24 Jul', '26 Jul', 'Jul'],
  ['1 Aug', '3 Aug', 'Aug'],
  ['14 Aug', '16 Aug', 'Aug'],
  ['29 Aug', '31 Aug', 'Aug'],
  ['4 Sep', '6 Sep', 'Sep'],
  ['11 Sep', '13 Sep', 'Sep'],
  ['18 Sep', '20 Sep', 'Sep'],
  ['27 Sep', '29 Sep', 'Sep'],
  ['2 Oct', '4 Oct', 'Oct'],
  ['16 Oct', '18 Oct', 'Oct'],
  ['29 Oct', '31 Oct', 'Oct'],
  ['6 Nov', '8 Nov', 'Nov'],
];

const MONTH_ORDER: Record<Departure['month'], number> = {
  Mar: 3,
  Apr: 4,
  May: 5,
  Jun: 6,
  Jul: 7,
  Aug: 8,
  Sep: 9,
  Oct: 10,
  Nov: 11,
};

function parseDay(s: string): number {
  return parseInt(s.split(' ')[0], 10) || 1;
}

export const DEPARTURES_2027: Departure[] = [
  ...RAW_7DAY.map(([start, end, month], i) => ({
    id: `7d-${i + 1}`,
    tourSlug: '7-day' as const,
    tourLabel: '7-Day Full Expedition',
    days: 7,
    start,
    end,
    month,
    year: 2027,
    priceUsd: 1120,
    status: 'Open' as const,
  })),
  ...RAW_5DAY.map(([start, end, month], i) => ({
    id: `5d-${i + 1}`,
    tourSlug: '5-day' as const,
    tourLabel: '5-Day Classic Circuit',
    days: 5,
    start,
    end,
    month,
    year: 2027,
    priceUsd: 800,
    status: 'Open' as const,
  })),
  ...RAW_3DAY.map(([start, end, month], i) => ({
    id: `3d-${i + 1}`,
    tourSlug: '3-day' as const,
    tourLabel: '3-Day Bozzhyra Express',
    days: 3,
    start,
    end,
    month,
    year: 2027,
    priceUsd: 480,
    status: 'Open' as const,
  })),
].sort((a, b) => {
  const mDiff = MONTH_ORDER[a.month] - MONTH_ORDER[b.month];
  if (mDiff !== 0) return mDiff;
  return parseDay(a.start) - parseDay(b.start);
});

export function getDeparturesForTour(slug: string): Departure[] {
  return DEPARTURES_2027.filter((d) => d.tourSlug === slug);
}

export const DEPARTURE_MONTHS: Departure['month'][] = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
