import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Shawn Kuts",
  tagline: "Cuts and texture styling from a five star reviewed Brampton barber.",
  category: "Barber",
  schemaType: "HairSalon",
  area: "Brampton, ON",
  siteUrl: "https://shawn-kuts-ca.vercel.app",

  theme: {
    preset: "barber-bold",
  },

  hero: {
    eyebrow: "Barber in Brampton",
    headline: "Cuts and texture styling",
    subhead: "Shawn Kuts is a Brampton barber who posts cuts, curls and texture styling almost daily, with the bio line making hair dreams come true. The bio also says five star reviewed barber. Book through Booksy.",
    images: [
      { src: "/images/post-3.jpg", alt: "A textured curly haircut from Shawn Kuts in Brampton", width: 720, height: 1280 },
      { src: "/images/post-6.jpg", alt: "A curly haircut with a textured top from Shawn Kuts", width: 720, height: 1280 },
      { src: "/images/post-10.jpg", alt: "A curly haircut with a textured fringe from Shawn Kuts", width: 720, height: 1280 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Cuts, curls and texture styling",
    "Five star reviewed barber, as posted in the bio",
    "Brampton, ON",
    "Book through Booksy",
  ],

  about: {
    title: "Welcome to Shawn Kuts",
    body: [
      "Shawn Kuts is a Brampton barber. The Instagram bio says making hair dreams come true and lists a five star reviewed barber. Daily reels show cuts, curly and textured styling, and haircut transformations.",
      "Book through Booksy, linked in the Instagram bio.",
    ],
    image: { src: "/images/post-3.jpg", alt: "A textured curly haircut from Shawn Kuts in Brampton", width: 720, height: 1280 },
  },

  menu: {
    label: "Services",
    title: "Cuts and styling",
    variant: "list",
    showPrices: false,
    priceNote: "Prices are on the Booksy page.",
    groups: [
      {
        title: "Services",
        items: [
          { name: "Cuts and texture styling", description: "Posted in daily reels in November." },
          { name: "Haircut transformations", description: "Before and after transformations were posted on November 7 and November 9." },
        ],
      },
    ],
    footnote: "Book through Booksy. The bio lists Brampton, ON.",
  },

  gallery: {
    title: "Recent cuts",
    items: [
      { src: "/images/post-3.jpg", width: 720, height: 1280, alt: "A textured curly haircut from Shawn Kuts in Brampton", caption: "A curly cut", href: "https://www.instagram.com/reel/DfyKEyrtc-G/" },
      { src: "/images/post-6.jpg", width: 720, height: 1280, alt: "A curly haircut with a textured top from Shawn Kuts", caption: "Curls and texture", href: "https://www.instagram.com/reel/Dfqp3WHNWuz/" },
      { src: "/images/post-10.jpg", width: 720, height: 1280, alt: "A curly haircut with a textured fringe from Shawn Kuts", caption: "A haircut transformation", href: "https://www.instagram.com/reel/DfdknbGteK8/" },
      { src: "/images/post-12.jpg", width: 720, height: 1280, alt: "A barber seated in a chair at Shawn Kuts", caption: "In the barber chair", href: "https://www.instagram.com/reel/DfYTaF_N5DF/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "shawn.kuts",
    embeds: ["https://www.instagram.com/reel/DfyKEyrtc-G/", "https://www.instagram.com/reel/Dfqp3WHNWuz/", "https://www.instagram.com/reel/DfdknbGteK8/"],
  },

  order: {
    label: "How to book",
    title: "Book a cut",
    intro: "Book through Booksy, linked in the Instagram bio. Shawn Kuts is a barber in Brampton.",
    headerCtaLabel: "Book now",
    dmMessage: "Hi Shawn Kuts! I would like to book a cut.\nPreferred day and time:\nCut or styling:",
    links: [
      { label: "Book now", href: "https://booksy.com/en-ca/20040_cutzbysb_barbershop_378573_canada" },
      { label: "Message on Instagram", href: "https://ig.me/m/shawn.kuts" },
    ],
    note: "Barber in Brampton, ON.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Use the Booksy link in the Instagram bio." },
    { q: "Where are you based?", a: "The bio and captions list Brampton, ON." },
  ],

  contact: {
    title: "Contact",
    area: "Brampton, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/shawn.kuts/" },
    ],
  },

  seo: {
    title: "Shawn Kuts | Barber in Brampton",
    description: "Brampton barber posting cuts, curls and texture styling. Five star reviewed barber, as listed in the bio. Book on Booksy.",
    keywords: ["Shawn Kuts", "Brampton barber", "texture styling Brampton", "fades Brampton"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
