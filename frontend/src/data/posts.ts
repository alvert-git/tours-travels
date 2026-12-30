export interface PostSection {
  heading: string;
  paragraphs: string[];
  /** Shown under the text */
  image?: { src: string; alt: string };
}

export interface Author {
  name: string;
  bio: string;
}

export interface Post {
  /** Also used in the page address: /blogs/:id */
  id: string;
  title: string;
  summary: string;
  minutes: number;
  image: string;
  imageAlt: string;
  /** ISO date of the last change */
  updated: string;
  author: Author;
  /** The tour suggested at the end */
  tourId: string;
  /** Short answers for people who only skim */
  facts: { label: string; value: string }[];
  faqs: { question: string; answer: string }[];
  sections: PostSection[];
}

// Placeholder. Replace with the real writers.
const team: Author = {
  name: "GoAway team",
  bio: "We plan treks, city walks and jungle trips across Nepal, and write down the things travellers ask us most.",
};

// Placeholder content. Replace with an API call once the backend exists.
export const posts: Post[] = [
  {
    id: "what-to-pack-for-a-teahouse-trek",
    title: "What to pack for a teahouse trek",
    summary: "You carry less than you think. Here is what earns its place in the bag, and what to rent in Kathmandu.",
    minutes: 3,
    image: "/images/annapurna-flags.jpg",
    imageAlt: "Prayer flags in front of a snow-covered peak",
    updated: "2026-12-30",
    author: team,
    tourId: "everest-base-camp",
    facts: [
      { label: "Best for", value: "First-time teahouse trekkers" },
      { label: "Rent in Thamel", value: "Down jacket and sleeping bag" },
      { label: "Buy before you fly", value: "Boots, so you can walk them in" },
      { label: "Bring in cash", value: "Rupees for the whole trek" },
    ],
    faqs: [
      {
        question: "Do I need my own sleeping bag?",
        answer: "Teahouses provide blankets, but a sleeping bag is warmer and cleaner, especially higher up. You can rent one in Thamel.",
      },
      {
        question: "Can I leave luggage in Kathmandu?",
        answer: "Most hotels will store a bag while you trek. Ask when you book, and keep your passport and valuables with you.",
      },
      {
        question: "Can I charge my phone on the trail?",
        answer: "Usually, for a fee. A power bank saves money, and keeping it in your sleeping bag at night helps it hold its charge.",
      },
    ],
    sections: [
      {
        heading: "Start with your feet",
        paragraphs: [
          "Bring boots you have already walked in for weeks. New boots are the most common reason people have a miserable second day. Add three or four pairs of wool socks and light shoes for the evenings.",
        ],
      },
      {
        heading: "Dress in layers",
        paragraphs: [
          "Mornings are freezing, midday can be T-shirt weather and the temperature drops the moment the sun goes behind a ridge. A base layer, a fleece, a warm down jacket and a waterproof shell cover almost everything.",
          "Down jackets and sleeping bags can be rented in Thamel, which saves both money and luggage space.",
        ],
      },
      {
        heading: "Small things that matter",
        paragraphs: [
          "Pack a head torch, sunscreen, sunglasses, a refillable bottle and a way to purify water. Bring a power bank too, since teahouses often charge for electricity. Carry enough cash in rupees, because machines are rare once you leave the larger villages.",
        ],
        image: { src: "/images/everest-trail-wide.jpg", alt: "Stupa on a hillside trail with snow-covered Himalayan peaks behind" },
      },
    ],
  },
  {
    id: "walking-kathmandus-old-squares",
    title: "Walking Kathmandu's old squares",
    summary: "Tiered temples, courtyards and tea stalls. How to see the old city on foot, before the crowds arrive.",
    minutes: 2,
    image: "/images/kathmandu-temples.jpg",
    imageAlt: "Tiled roofs of tiered temples in Kathmandu",
    updated: "2026-12-30",
    author: team,
    tourId: "kathmandu-valley",
    facts: [
      { label: "Best time", value: "Early morning" },
      { label: "Good route", value: "Thamel, Asan, Indra Chowk, Durbar Square" },
      { label: "Allow", value: "Half a day, with tea stops" },
      { label: "Wear", value: "Shoes that slip off easily" },
    ],
    faqs: [
      {
        question: "Is there an entrance fee?",
        answer: "Foreign visitors buy a ticket at Kathmandu Durbar Square. Keep it with you, as it may be checked again.",
      },
      {
        question: "Do I need a guide?",
        answer: "You can walk it alone, but a local guide explains the carvings and customs you would otherwise pass by.",
      },
      {
        question: "What should I wear?",
        answer: "Clothes that cover your shoulders and knees are respectful at temples and shrines.",
      },
    ],
    sections: [
      {
        heading: "Go early",
        paragraphs: [
          "By seven in the morning the squares are already busy, but with people on their way to temples and markets rather than tour groups. The light is soft, and tea sellers are just getting started.",
        ],
      },
      {
        heading: "Take the back lanes",
        paragraphs: [
          "Walk between Thamel and Durbar Square through Asan and Indra Chowk. You will pass spice shops, brass sellers and small shrines set into the walls. Look up as well: some of the best woodcarving is on the windows above the shops.",
        ],
      },
      {
        heading: "Be a good guest",
        paragraphs: [
          "Walk clockwise around stupas and shrines, take your shoes off where others do, and ask before you photograph anyone. Some inner temples are open only to Hindus, and signs will tell you which.",
        ],
        image: { src: "/images/boudhanath-wide.jpg", alt: "Boudhanath stupa seen from above, surrounded by the city" },
      },
    ],
  },
  {
    id: "a-quiet-day-beside-phewa-lake",
    title: "A quiet day beside Phewa Lake",
    summary: "Boats, a hilltop pagoda and the best hour to be on the water in Pokhara.",
    minutes: 2,
    image: "/images/phewa-dusk.jpg",
    imageAlt: "Small boats on a still lake at dusk, with misty hills behind",
    updated: "2026-12-30",
    author: team,
    tourId: "pokhara",
    facts: [
      { label: "Where", value: "Lakeside, Pokhara" },
      { label: "Best light", value: "Early morning and dusk" },
      { label: "Walk to the pagoda", value: "About an hour uphill" },
      { label: "Bring", value: "Water, sun hat and a light layer" },
    ],
    faqs: [
      {
        question: "Can I reach the pagoda without the walk?",
        answer: "Yes. A taxi can take you most of the way by road, with a short climb at the end.",
      },
      {
        question: "When are the mountain views clearest?",
        answer: "Autumn and early spring mornings are the most reliable. Clouds often build up later in the day.",
      },
      {
        question: "Do I need to know how to row?",
        answer: "No. You can hire a boat with a rower and simply enjoy the view.",
      },
    ],
    sections: [
      {
        heading: "Morning on the water",
        paragraphs: [
          "The lake is calmest early in the day. On a clear morning you can see the Annapurnas reflected in it, usually before the breeze picks up. Hire a wooden boat with or without a rower, and wear the life jacket.",
        ],
        image: { src: "/images/phewa-lake-wide.jpg", alt: "Colourful wooden boats moored on Phewa Lake" },
      },
      {
        heading: "Up to the pagoda",
        paragraphs: [
          "Row to the far shore and follow the forest path up to the World Peace Pagoda. It takes about an hour at an easy pace, and the view back over the lake is the reward.",
        ],
      },
      {
        heading: "Stay for dusk",
        paragraphs: [
          "Come back down in time for the evening. The hills turn blue one behind another, the last boats head in, and there is nothing at all you need to do about it.",
        ],
      },
    ],
  },
];
