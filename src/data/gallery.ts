export type GalleryCategory =
  | "All"
  | "Minimal"
  | "French"
  | "Chrome"
  | "Art"
  | "Bridal";

export const galleryCategories: GalleryCategory[] = [
  "All",
  "Minimal",
  "French",
  "Chrome",
  "Art",
  "Bridal",
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  src: string;
  alt: string;
  finish: string;
  suggestedService: string;
  caption: string;
}

/**
 * Central lookbook gallery collection.
 * Replace `src` files inside `public/images/` or add entries here to update the gallery.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "sheer-ivory-nude",
    title: "Milk Bath BIAB",
    category: "Minimal",
    src: "/images/gallery-nude.jpg",
    alt: "Sheer milky blush builder gel manicure framed against cream botanicals",
    finish: "Sheer Milky Blush · Short Squoval",
    suggestedService: "BIAB / Builder Gel",
    caption:
      "Clean, translucent builder gel finish designed for effortless everyday polish and healthy natural length.",
  },
  {
    id: "champagne-chrome",
    title: "Champagne Glazed Chrome",
    category: "Chrome",
    src: "/images/gallery-chrome.jpg",
    alt: "Warm champagne pearl chrome manicure on long sculpted nails",
    finish: "Mirror Pearl Glaze · Sculpted Tapered",
    suggestedService: "Gel Extensions",
    caption:
      "Luminous champagne pearl chrome rubbed over a sheer warm beige base for a soft metallic sheen.",
  },
  {
    id: "timeless-french",
    title: "Signature Crisp French",
    category: "French",
    src: "/images/gallery-french.jpg",
    alt: "Classic clean white French tip manicure with delicate gold ring accent",
    finish: "Sheer Pink Base · Crisp Ivory Tips",
    suggestedService: "French & Minimal Designs",
    caption:
      "Balanced proportions and razor-clean smile lines tailored to elongate the natural nail bed.",
  },
  {
    id: "botanical-line-art",
    title: "Delicate Flutter & Shimmer",
    category: "Art",
    src: "/images/gallery-floral.jpg",
    alt: "Blush nude almond nails with fine hand-painted white wing art and rose-gold glitter",
    finish: "Hand-Painted Micro Line Art · Almond",
    suggestedService: "Custom Nail Art",
    caption:
      "Fine brushwork paired with champagne micro-glitter accent nails over a warm rose-nude base.",
  },
  {
    id: "bridal-pearl-beige",
    title: "Warm Cashmere & Pearls",
    category: "Bridal",
    src: "/images/gallery-bridal.jpg",
    alt: "High-gloss neutral caramel beige manicure styled with luminous pearls and silk",
    finish: "High-Gloss Caramel Nude · Soft Square",
    suggestedService: "Gel Polish",
    caption:
      "An understated bridal-ready neutral tone chosen to complement ivory silk, gold, and heirloom pearls.",
  },
  {
    id: "silk-blush-minimal",
    title: "Silk Veil Blush",
    category: "Minimal",
    src: "/images/gallery-minimal.jpg",
    alt: "Soft pastel blush manicure resting gently on pleated ivory silk fabric",
    finish: "Soft Rosewater Cream · Natural Square",
    suggestedService: "Signature Manicure",
    caption:
      "Opaque pastel blush with glass-smooth edges for clients who love quiet, refined colour.",
  },
  {
    id: "dusty-rose-shimmer",
    title: "Dusty Rose Accent",
    category: "Art",
    src: "/images/gallery-blush-art.jpg",
    alt: "Mauve dusty-rose almond manicure with a single pink glitter accent nail",
    finish: "Dusty Mauve Gloss · Almond",
    suggestedService: "Custom Nail Art",
    caption:
      "Muted dusty-rose gel paired with a fine rose-tinted shimmer accent nail for subtle evening radiance.",
  },
  {
    id: "bridal-lace-french",
    title: "Heirloom Lace French",
    category: "Bridal",
    src: "/images/gallery-bridal-lace.jpg",
    alt: "Bridal French manicure featuring delicate white lace detailing and diamond ring",
    finish: "Lace Detail French · Soft Square",
    suggestedService: "French & Minimal Designs",
    caption:
      "Romantic bridal French tips elevated with fine hand-detailed lacework along the smile line.",
  },
  {
    id: "sculpted-modern-french",
    title: "Sculpted Studio French",
    category: "French",
    src: "/images/gallery-french-sculpted.jpg",
    alt: "Long sculpted gel extension French manicure in a minimalist white studio",
    finish: "Deep Smile French · Sculpted Square",
    suggestedService: "Gel Extensions",
    caption:
      "Architectural sculpted extensions with an elongated pink nail bed and sharp white French cuff.",
  },
  {
    id: "editorial-contrast-duo",
    title: "Porcelain & Espresso Contrast",
    category: "Art",
    src: "/images/gallery-abstract.jpg",
    alt: "Editorial duo featuring creamy greige almond nails paired with glossy obsidian nails",
    finish: "Tonal Editorial Duo · Almond & Short Oval",
    suggestedService: "Custom Nail Art",
    caption:
      "High-contrast editorial styling pairing creamy stone neutrals with deep glossy dark lacquer.",
  },
];
