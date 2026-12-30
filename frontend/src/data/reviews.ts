export interface Review {
  id: string;
  quote: string;
  /** Whole stars, 1 to 5 */
  rating: number;
  date: string;
  author: string;
  country: string;
  /** Photo in /public/images. An icon is shown when there is none. */
  photo?: string;
  tourId: string;
  /** Sample text for the design. Sample reviews are labelled as such on the page. */
  isSample: boolean;
}

const sample = { rating: 5, date: "Month, year", author: "Traveller name", country: "Country", isSample: true };

// Replace these with real reviews from your own customers, and set isSample to false.
export const reviews: Review[] = [
  {
    ...sample,
    id: "sample-1",
    quote:
      "A review goes here. It works best when the traveller describes one moment they still think about, and how the guide helped them get there.",
    tourId: "everest-base-camp",
  },
  {
    ...sample,
    id: "sample-2",
    quote:
      "A review goes here. Two or three sentences about the guide, the pace and the places are plenty. Longer reviews fit too, and the cards stay the same height.",
    tourId: "chitwan",
  },
  {
    ...sample,
    id: "sample-3",
    quote: "A review goes here. Something specific is more convincing than general praise.",
    tourId: "kathmandu-valley",
  },
  {
    ...sample,
    id: "sample-4",
    quote: "A review goes here. Ask travellers for a photo of themselves on the trip, with permission to publish it.",
    tourId: "mardi-himal",
  },
  {
    ...sample,
    id: "sample-5",
    quote: "A review goes here. A mix of treks and easier tours helps every kind of visitor find someone like them.",
    tourId: "pokhara",
  },
  {
    ...sample,
    id: "sample-6",
    quote: "A review goes here. Keep the traveller's own words, and only shorten them with their agreement.",
    tourId: "namobuddha",
  },
];
