// Landing page content for Praneeta's Lakshmi Homes.
// Facts come from the Lakshmi Homes entry on the Praneeta Developers website.
import { RERA_LINE } from "./site";
const img = (n) => `/images/lh-${n}-1600.webp`;

export const HERO = {
  the: `Praneeta's`,
  word: `Lakshmi`,
  script: `Homes`,
  labelLeft: `Kardanur`,
  labelRight: `Hyderabad`,
  tagline: [`G+1 Villas`, `Clubhouse`, `New Launch`],
  imageSrc: `/images/lh-hero.webp`,
  imageAlt: `A street of G+1 villas at Praneeta's Lakshmi Homes`,
};

export const ABOUT = {
  title: `Kardanur - Isnapur Road`,
  label: `New launch`,
  placeTitle: `A Gated *Villa* Community`,
  description: `Low-density villa living with green corridors, wide internal roads and a residents' clubhouse, right on the 100 ft Radial Road.`,
  descriptionHighlight: `green corridors,`,
  stats: [
    { value: `G+1`, label: `Luxury villas` },
    { value: `100`, label: `ft Radial Road frontage` },
    { value: `60`, label: `ft spinal road` },
    { value: `5`, label: `Mins to ORR Exit 2A` },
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
      label: `On the road that matters`,
      quote: `Bang on the 100 ft Radial Road, which runs directly along the front of the project.`,
      role: `Kardanur - Isnapur Radial Road`,
      images: [img(`elevation-east-day`), img(`elevation-east-night`)],
      alt: `East facing villa by day and in the evening`,
    },
  ],
};

export const VILLAS = {
  label: `Villas`,
  title: `East & West Facing *Villas*`,
  description: `G+1 homes with deep balconies, planted terraces and covered parking.`,
  points: [`East facing`, `West facing`, `Clubhouse`],
  items: [
    { tag: `East`, title: `East facing villas`, description: `Morning light, stone-clad accents and arched windows.`, href: `#contact`, imageSrc: img(`elevation-east-day`), imageAlt: `East facing villa elevation` },
    { tag: `West`, title: `West facing villas`, description: `Wide frontage, planted balconies and a shaded car porch.`, href: `#contact`, imageSrc: img(`elevation-west-day`), imageAlt: `West facing villa elevation` },
    { tag: `Community`, title: `Residents' clubhouse`, description: `A grand clubhouse at the heart of community life.`, href: `#amenities`, imageSrc: img(`clubhouse-day`), imageAlt: `Clubhouse elevation` },
  ],
};

export const LOCATION = {
  label: `West Hyderabad`,
  title: `Close to the *ORR*`,
  text: ``,
  features: [
    { kicker: `5 Minutes to Exit 2A`, text: `A short drive to the Outer Ring Road, with Kokapet Neopolis and the Financial District close by.`, imageSrc: img(`street-west-day`), imageAlt: `Villas along a wide internal road` },
    { kicker: `A Growth Belt`, text: `Positioned in the Kokapet - Kollur - Velimela - Kardanur belt, with easy access to Mokila.`, imageSrc: img(`street-east-night`), imageAlt: `Villa street in the evening` },
  ],
  mapUrl: ``,
  reach: {
    label: `Location`,
    title: `Everything Within *Reach*`,
    text: `Kardanur, with the city's western corridor around you.`,
    images: [img(`elevation-west-night`), img(`elevation-east-night`), img(`clubhouse-night`)],
    items: [
      { icon: `car`, title: `ORR Exit 2A in 5 minutes` },
      { icon: `bag`, title: `Kokapet Neopolis close by` },
      { icon: `cap`, title: `Financial District close by` },
      { icon: `plus`, title: `Kollur, Mokila & Patancheru access` },
    ],
    cta: ``,
  },
};

export const AMENITIES = {
  intro: { label: `Lifestyle`, title: `Clubhouse`, script: `& open greens`, text: `A place to gather, inside the gates.`, cta: `Enquire now`, href: `#contact` },
  clubhouses: [
    { name: `By day`, badge: `Clubhouse`, imageSrc: img(`clubhouse-day`), imageAlt: `Clubhouse by day`, details: [`Grand residents' clubhouse`, `Landscaped green corridors`] },
    { name: `By evening`, badge: `Clubhouse`, imageSrc: img(`clubhouse-night`), imageAlt: `Clubhouse in the evening`, details: [`Grand residents' clubhouse`, `Open green spaces`] },
  ],
};

export const GALLERY = {
  word: `The Clubhouse`,
  subtitle: `The centre of community life`,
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
