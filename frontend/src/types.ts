export interface ItineraryStep {
  /** First day this step covers. Steps run until the next one starts. */
  day: number;
  title: string;
  detail: string;
}

export interface Tour {
  /** Also used in the page address: /tours/:id */
  id: string;
  name: string;
  region: string;
  days: number;
  difficulty: "Easy" | "Moderate" | "Challenging";
  /** Metres above sea level, at the highest point reached */
  maxAltitude: number;
  season: string;
  summary: string;
  overview: string;
  highlights: string[];
  itinerary: ItineraryStep[];
  included: string[];
  notIncluded: string[];
  image: string;
  /** Larger version for the top of the details page */
  cover: string;
  imageAlt: string;
  /** CSS object-position, for photos whose subject is off centre */
  imageFocus?: string;
  /** USD, per person, for the whole tour */
  price: number;
  /** Shown in the moving strip on the home page */
  popular: boolean;
}

export interface TripSearch {
  /** Empty string means "anywhere in Nepal" */
  tourId: string;
  /** ISO dates. Both are empty when the traveller is flexible. */
  start: string;
  end: string;
  persons: number;
  rooms: number;
}
