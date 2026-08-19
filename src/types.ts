export type PageTab = 'home' | 'tours' | 'honeymoon' | 'cars' | 'destinations' | 'blog' | 'about' | 'contact';

export interface TourPackage {
  id: string;
  title: string;
  durationLabel: string; // e.g. "1 Hari", "2 Hari 1 Malam"
  durationDays: number;
  durationCategory: 'one-day' | '2d1n' | '3d2n' | '4d3n' | 'multi-day';
  priceStartingFrom: number; // in IDR
  priceDisplay: string; // e.g. "Mulai Rp 500k"
  tagCategory: 'Honeymoon' | 'Family' | 'Adventure' | 'One Day Tour' | 'Complete' | 'Island Hopping';
  type: 'honeymoon' | 'family' | 'adventure' | 'general';
  imageUrl: string;
  imageAlt: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  itinerary: {
    day: number;
    title: string;
    activities: string[];
  }[];
  included: string[];
  excluded: string[];
}

export interface HoneymoonPackage {
  id: string;
  title: string;
  durationLabel: string;
  pricePerPerson: number;
  priceDisplay: string;
  imageUrl: string;
  imageAlt: string;
  badge: string;
  description: string;
  romanticPerks: string[];
  itinerary: {
    day: number;
    title: string;
    activities: string[];
  }[];
  hotelOptions: string[];
}

export interface RentalCar {
  id: string;
  name: string;
  category: string;
  capacity: string;
  transmission: string;
  pricePerDay: number;
  priceDisplay: string;
  imageUrl: string;
  imageAlt: string;
  features: string[];
  includes: string[];
  popularFor: string;
}

export interface Destination {
  id: string;
  name: string;
  tagline: string;
  badge: string;
  heroImage: string;
  heroImageAlt: string;
  introTitle: string;
  introDescription: string;
  introDescription2?: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  activities: {
    title: string;
    icon: string;
    description: string;
    imageUrl: string;
    imageAlt: string;
  }[];
  transportInfo: {
    fromBali: string;
    fromLombok: string;
  };
  tips: string[];
}
