// Landing page content for Praneeta's Lakshmi Homes.
// Facts come from the Lakshmi Homes entry on the Praneeta Developers website.
import { FILE_NO, MAP_URL, RERA_LINE } from "./site";
const img = (n) => `/images/lh-${n}-1600.webp`;

export const HERO = {
  the: `Praneeta's`,
  word: `Lakshmi Homes`,
  script: `A Millionaire's Neighbourhood. A Middle-Class Family's Dream Home.`,
  labelLeft: `Kardanur`,
  labelRight: `Hyderabad`,
  tagline: [`New Launch`, `G+1 Villas`, `5 mins to ORR Exit 2A`],
  imageSrc: `/images/lh-hero.webp`,
  imageAlt: `A street of G+1 villas at Praneeta's Lakshmi Homes`,
};

export const ABOUT = {
  title: `Kardanur - Isnapur`,
  label: `New launch`,
  placeTitle: `A Gated *Villa* Community`,
  description: `Praneeta's flagship new launch: low-density G+1 villas with green corridors, underground utilities and a grand residents' clubhouse, bang on the 100 ft Radial Road.`,
  descriptionHighlight: `green corridors,`,
  stats: [
    { value: `G+1`, label: `Luxury villas` },
    { value: `100`, label: `ft Radial Road frontage` },
    { value: `60`, label: `ft spinal road` },
    { value: `5`, label: `Mins drive to ORR Exit 2A` },
  ],
  items: [
    { imageSrc: img(`street-east-day`), imageAlt: `East facing villas by day` },
    { imageSrc: img(`street-east-night`), imageAlt: `East facing villas in the evening` },
  ],
};

export const WHY = {
  label: `Why Lakshmi Homes?`,
  title: `Room to *Breathe*`,
  items: [
    {
      label: `Planned community`,
      quote: `A 60 ft spinal master road, 40 ft and 30 ft residential avenues, landscaped green corridors and underground utilities.`,
      role: `Master-planned G+1 gated community`,
      images: [img(`street-west-day`), img(`street-west-night`)],
      alt: `Villa street by day and in the evening`,
    },
    {
      label: `Bang on 100 ft Radial Road`,
      quote: `The Radial Road runs directly along the front of the project, with easy access to Kollur, Mokila and Kardanur.`,
      role: `Kardanur - Isnapur Radial Road`,
      images: [img(`elevation-east-day`), img(`elevation-east-night`)],
      alt: `East facing villa by day and in the evening`,
    },
  ],
};

export const VILLAS = {
  label: `Villas`,
  title: `East & West Facing *Villas*`,
  description: `G+1 luxury villas in two facings, inside a master-planned gated community.`,
  points: [`East facing`, `West facing`, `Clubhouse`],
  items: [
    { tag: `East`, title: `East facing villas`, description: `Stone-clad accents, arched windows and planted balconies.`, href: `#contact`, imageSrc: img(`elevation-east-day`), imageAlt: `East facing villa elevation` },
    { tag: `West`, title: `West facing villas`, description: `Planted balconies, a covered car porch and a terrace above.`, href: `#contact`, imageSrc: img(`elevation-west-day`), imageAlt: `West facing villa elevation` },
    { tag: `Community`, title: `Residents' clubhouse`, description: `A grand clubhouse with open greens for the community.`, href: `#amenities`, imageSrc: img(`clubhouse-day`), imageAlt: `Clubhouse elevation` },
  ],
};

export const LOCATION = {
  label: `Location advantage`,
  title: `West Hyderabad's *Growth Belt*`,
  text: ``,
  features: [
    { kicker: `5 Minutes to Exit 2A`, text: `A 5-minute drive to ORR Exit 2A, with Kokapet Neopolis and the Financial District close by.`, imageSrc: img(`street-west-day`), imageAlt: `Villas along a wide internal road` },
    { kicker: `A Growth Belt`, text: `Set along the Kokapet - Kollur - Velimela - Kardanur belt, with low-density surroundings and the city's IT hubs within reach.`, imageSrc: img(`street-east-night`), imageAlt: `Villa street in the evening` },
  ],
  mapUrl: MAP_URL,
  reach: {
    label: `Location`,
    title: `Everything Within *Reach*`,
    text: `Approximate drive times from Kardanur.`,
    images: [img(`elevation-west-night`), img(`elevation-east-night`), img(`clubhouse-night`), img(`street-west-night`)],
    items: [
      { icon: `car`, title: `ORR Exit 2A: 5 mins` },
      { icon: `building`, title: `Neopolis, Kokapet: 20 – 25 mins` },
      { icon: `building`, title: `Financial District: 25 – 30 mins` },
      { icon: `building`, title: `HITEC City: 35 – 40 mins` },
    ],
    cta: `Open in Google Maps`,
  },
};

export const AMENITIES = {
  intro: { label: `Lifestyle`, title: `Clubhouse`, script: `& open greens`, text: `A grand residents' clubhouse and landscaped green corridors.`, cta: `Enquire now`, href: `#contact` },
  clubhouses: [
    { name: `By day`, badge: `Clubhouse`, imageSrc: img(`clubhouse-day`), imageAlt: `Clubhouse by day`, details: [`Grand residents' clubhouse`, `Landscaped green corridors`] },
    { name: `By evening`, badge: `Clubhouse`, imageSrc: img(`clubhouse-night`), imageAlt: `Clubhouse in the evening`, details: [`Grand residents' clubhouse`, `Open green spaces`] },
  ],
};

export const GALLERY = {
  word: `The Clubhouse`,
  subtitle: `For the residents of Lakshmi Homes`,
  quote: `Praneeta's Lakshmi Homes, Kardanur.`,
  credit: RERA_LINE,
  imageSrc: img(`clubhouse-night`),
  imageAlt: `The clubhouse lit in the evening`,
  items: [
    [`street-east-day`, `East facing street`],
    [`street-west-night`, `West facing street, evening`],
    [`elevation-east-night`, `East facing villa`],
    [`elevation-west-day`, `West facing villa`],
  ].map(([n, title]) => ({ title, imageSrc: img(n), imageAlt: title })),
};

export const CTA = {
  title: `Schedule a visit today`,
  script: ``,
  contentOffset: `max(0px, min(5.5rem, calc(100svh - 820px)))`,
  description: `See the site in person`,
  imageSrc: img(`street-east-night`),
  poster: img(`street-east-night`),
  imageAlt: `Villas lit at dusk`,
  primaryButton: { text: `Enquire now`, href: `#contact` },
};

/** Developer facts, from the About page of the Praneeta Developers site. */
export const DEVELOPER_INFO = {
  label: `The developer`,
  title: `Praneeta Developers`,
  text: `Building gated villa and apartment communities across West Hyderabad, led by founder and managing director V. Devula Nayak.`,
  stats: [
    { value: `20+`, label: `Years, since 2005` },
    { value: `2.5M+`, label: `Sft active & delivered` },
  ],
  projects: [
    { name: `Amity Villas`, place: `Mokila` },
    { name: `The Patio Villas`, place: `Mokila` },
    { name: `The Santorini Villas`, place: `Mokila` },
    { name: `Praneeta Meridian`, place: `Kondakal` },
    { name: `Singapore Town`, place: `Shankarpally` },
  ],
};

export const FAQS = [
  { q: `Where is Lakshmi Homes?`, a: `On the Kardanur - Isnapur Radial Road in West Hyderabad, a 5-minute drive from ORR Exit 2A, with easy access to Kollur and Mokila.` },
  { q: `What kind of homes are these?`, a: `G+1 luxury villas in a master-planned gated community, in east and west facing options.` },
  { q: `How wide are the roads?`, a: `The project fronts the 100 ft Radial Road. Inside, a 60 ft spinal master road connects 40 ft and 30 ft residential avenues.` },
  { q: `What does the community include?`, a: `A grand residents' clubhouse, landscaped green corridors, open greens and underground utilities.` },
  { q: `What is the approval status?`, a: `The HMDA permission submission file number is ${FILE_NO}. Please ask our team for the latest status and documents.` },
  { q: `How do I get prices, sizes and floor plans?`, a: `Send an enquiry below, or call or WhatsApp +91 62932 22333. You can also book a guided site visit.` },
];
