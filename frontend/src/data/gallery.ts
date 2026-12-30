export interface Photo {
  /** Shown in the grid */
  src: string;
  /** Shown when the photo is opened. Often the same file. */
  large: string;
  alt: string;
  caption: string;
  /** CSS object-position, for photos whose subject is off centre */
  focus?: string;
}

const image = (name: string, large = name) => ({ src: `/images/${name}.jpg`, large: `/images/${large}.jpg` });

// Shown in this order. The first of every six is the large one. The home page shows the first six.
export const photos: Photo[] = [
  { ...image("mardi-himal", "mardi-himal-wide"), alt: "Prayer flags on a ridge with Machapuchare in the distance", caption: "Machapuchare from the Mardi Himal trail" },
  { ...image("boudhanath", "boudhanath-wide"), alt: "Boudhanath stupa seen from above, surrounded by the city", caption: "Boudhanath, Kathmandu" },
  { ...image("chitwan-rhino"), alt: "One-horned rhino standing in tall green grass", caption: "One-horned rhino, Chitwan", focus: "8% 50%" },
  { ...image("phewa-lake", "phewa-lake-wide"), alt: "Colourful wooden boats moored on Phewa Lake", caption: "Boats on Phewa Lake, Pokhara" },
  { ...image("namobuddha", "namobuddha-wide"), alt: "Golden monastery roofs overlooking misty hills", caption: "Monastery at Namobuddha" },
  { ...image("everest-trail", "everest-trail-wide"), alt: "Stupa on a hillside trail with snow-covered Himalayan peaks behind", caption: "On the trail to Everest Base Camp" },
  { ...image("ama-dablam"), alt: "Snowy peak at sunset with glowing orange clouds behind it", caption: "Last light on Ama Dablam" },
  { ...image("prayer-wheels"), alt: "Row of carved metal prayer wheels under prayer flags", caption: "Prayer wheels" },
  { ...image("kathmandu-temples"), alt: "Tiled roofs of tiered temples in Kathmandu", caption: "Temple roofs, Kathmandu" },
  { ...image("annapurna-flags"), alt: "Prayer flags in front of a snow-covered peak", caption: "Prayer flags in the Annapurnas" },
  { ...image("phewa-dusk"), alt: "Small boats on a still lake at dusk, with misty hills behind", caption: "Phewa Lake at dusk" },
  { ...image("hero-poster"), alt: "Sunlit snow peak rising above a layer of cloud", caption: "Ama Dablam above the clouds" },
];
