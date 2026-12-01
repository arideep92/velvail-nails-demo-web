export interface TestimonialItem {
  id: string;
  quote: string;
  label: string;
  serviceTag: string;
}

/**
 * Sample demonstration testimonials only.
 * Clearly labeled in the UI as sample copy — not real customer reviews.
 */
export const sampleTestimonials: TestimonialItem[] = [
  {
    id: "sample-1",
    quote:
      "The sheer BIAB finish looked effortless and refined for weeks. Every edge and cuticle line felt so thoughtfully finished.",
    label: "Sample Client Experience 01",
    serviceTag: "BIAB / Builder Gel",
  },
  {
    id: "sample-2",
    quote:
      "I brought a subtle fabric swatch for inspiration, and the micro-French set matched the mood without feeling overdone.",
    label: "Sample Client Experience 02",
    serviceTag: "French & Minimal Designs",
  },
  {
    id: "sample-3",
    quote:
      "Calm, unhurried, and genuinely personal. The studio felt like a quiet hour away rather than a rushed salon visit.",
    label: "Sample Client Experience 03",
    serviceTag: "Signature Manicure & Art",
  },
];
