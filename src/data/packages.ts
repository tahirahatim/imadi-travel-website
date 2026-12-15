export type SharingPrices = { quad: number; triple: number; double: number };
export type TravelOption = { title: string; note?: string; prices: SharingPrices };
export type TravelPackage = {
  slug: string;
  title: string;
  season: string;
  duration: string;
  departureDates: { start: string; end: string }[];
  destinations: string[];
  coverImage: string;
  gallery: string[];
  currency: string;
  options: TravelOption[];
  inclusions: string[];
  exclusions: string[];
  itinerary: { day: number; title: string; description: string }[];
  availability: 'available' | 'limited' | 'sold-out' | 'unconfirmed';
  bookingEmail: string;
  bookingPhone: string;
};

// Content is kept in data, separate from the page layout, ready for a WordPress
// collection/API connection. Values here come directly from the supplied artwork.
export const packages: TravelPackage[] = [{
  slug: 'winter-expedition-2026-27',
  title: 'Winter Expedition',
  season: '2026–27',
  duration: '10 days',
  departureDates: [{ start: '25 December 2026', end: '3 January 2027' }],
  destinations: ['Kashmir', 'Neelum Valley', 'Shogran', 'Swat', 'Malam Jabba', 'Kalam'],
  coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1500&q=85',
  gallery: ['/images/winter-expedition-poster.webp', '/images/winter-pricing-poster.webp'],
  currency: 'PKR',
  options: [
    { title: 'Without Islamabad stay', prices: { quad: 40800, triple: 42100, double: 45350 } },
    { title: 'With 1 night Islamabad stay', prices: { quad: 43800, triple: 45500, double: 49500 } },
    { title: 'Karachi to Karachi', note: 'Including bus tickets', prices: { quad: 59800, triple: 61500, double: 65500 } },
  ],
  inclusions: [
    'Hotel accommodation as per selected option',
    'Transport via Toyota Coaster or HiAce',
    '4×4 jeep transfers for Upper Kalam and Shogran',
    'Guided sightseeing tours as per itinerary',
    'Dedicated tour guide',
    'Basic first-aid kit',
    'Tour photography',
    'Daily breakfast and dinner',
  ],
  exclusions: [],
  itinerary: [],
  availability: 'unconfirmed',
  bookingEmail: 'connect@imaditravel.com',
  bookingPhone: '+92 336 0053222',
}];
