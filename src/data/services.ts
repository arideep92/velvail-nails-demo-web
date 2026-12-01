import { formatInr } from "@/lib/utils";

export interface NailService {
  id: string;
  number: string;
  name: string;
  description: string;
  duration: string;
  startingPrice: number;
  pricePrefix?: "From ";
  image: string;
  imageAlt: string;
  highlights: string[];
}

/**
 * Central illustrative service menu & sample demonstration prices.
 * Edit `startingPrice` and `pricePrefix` here to update pricing across the site.
 */
export const nailServices: NailService[] = [
  {
    id: "signature-manicure",
    number: "01",
    name: "Signature Manicure",
    description:
      "Precision nail shaping, gentle cuticle care, exfoliating hand ritual, and a breathable high-gloss or buffed natural finish.",
    duration: "45 mins (Sample)",
    startingPrice: 499,
    image: "/images/gallery-nude.jpg",
    imageAlt: "Clean natural manicure with refined cuticle care and glossy sheer finish",
    highlights: ["Custom nail shaping", "Refined cuticle detailing", "Nourishing hand finish"],
  },
  {
    id: "gel-polish",
    number: "02",
    name: "Gel Polish",
    description:
      "Rich, chip-resistant colour cured to a mirror-smooth shine with an emphasis on seamless cuticle proximity and even reflection.",
    duration: "60 mins (Sample)",
    startingPrice: 799,
    image: "/images/gallery-blush-art.jpg",
    imageAlt: "Glossy gel polish manicure in soft blush tones",
    highlights: ["Curated neutral & editorial shades", "Glass-like top coat", "Long-wear glossy finish"],
  },
  {
    id: "gel-extensions",
    number: "03",
    name: "Gel Extensions",
    description:
      "Tailored length and sculpted silhouette—from soft almond to sleek square—crafted to feel balanced, light, and refined.",
    duration: "90–120 mins (Sample)",
    startingPrice: 1499,
    image: "/images/gallery-chrome.jpg",
    imageAlt: "Sculpted gel extensions with luminous glazed finish",
    highlights: ["Custom length & silhouette", "Balanced apex architecture", "Lightweight feel"],
  },
  {
    id: "biab-builder-gel",
    number: "04",
    name: "BIAB / Builder Gel",
    description:
      "Structured builder gel overlay designed to support natural nail growth with a clean, barely-there luxury aesthetic.",
    duration: "75 mins (Sample)",
    startingPrice: 1199,
    image: "/images/gallery-minimal.jpg",
    imageAlt: "Structured BIAB builder gel manicure in warm sheer neutral",
    highlights: ["Natural nail reinforcement", "Sheer milky & nude tones", "Clean structured profile"],
  },
  {
    id: "custom-nail-art",
    number: "05",
    name: "Custom Nail Art",
    description:
      "Bespoke hand-painted motifs, chrome glazing, botanical micro-details, and sculptural textures tailored to your mood or occasion.",
    duration: "Add-on / 30–60 mins",
    startingPrice: 299,
    pricePrefix: "From ",
    image: "/images/gallery-floral.jpg",
    imageAlt: "Hand-painted bespoke botanical nail art set",
    highlights: ["Bespoke moodboard translation", "Fine hand-painted detail", "Pearls, chrome & textures"],
  },
  {
    id: "french-minimal-designs",
    number: "06",
    name: "French & Minimal Designs",
    description:
      "Crisp micro-French tips, negative-space lines, and understated tonal accents for an effortlessly polished signature look.",
    duration: "75–90 mins (Sample)",
    startingPrice: 999,
    pricePrefix: "From ",
    image: "/images/gallery-french.jpg",
    imageAlt: "Timeless micro-French manicure on almond nails",
    highlights: ["Ultra-fine French smile lines", "Sheer editorial bases", "Modern tonal pairings"],
  },
];

export function formatServicePrice(service: NailService): string {
  const formatted = formatInr(service.startingPrice);
  return service.pricePrefix ? `${service.pricePrefix}${formatted}` : formatted;
}
