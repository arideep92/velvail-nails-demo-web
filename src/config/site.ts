export interface NavItem {
  label: string;
  href: string;
}

export interface StudioHoursItem {
  days: string;
  hours: string;
}

/**
 * Central WhatsApp configuration.
 * Replace with digits only including country code (e.g., "919876543210")
 * when deploying for a live studio. Leave empty in demo mode to display
 * a safe configuration notice instead of opening a broken link.
 */
export const WHATSAPP_NUMBER = "";

export interface SiteConfig {
  brandName: string;
  tagline: string;
  description: string;
  siteUrl: string;
  demoMode: boolean;
  demoNotice: string;
  bookingEnabled: boolean;
  bookingEndpoint: string;
  whatsappNumber: string;
  location: string;
  locationNote: string;
  phone: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  openingHours: StudioHoursItem[];
  navItems: NavItem[];
  nailLengths: string[];
  preferredTimeSlots: string[];
}

export const siteConfig: SiteConfig = {
  brandName: "VELVET NAILS",
  tagline: "Your Nails. Your Signature.",
  description:
    "VELVET NAILS is an independent luxury nail artistry studio concept crafted around thoughtful design, personal expression, and refined detail.",
  siteUrl: "https://velvet-nails-demo.example",
  demoMode: true,
  demoNotice:
    "Demonstration Showcase — All studio details, sample prices, and sample testimonials are fictional placeholders.",
  bookingEnabled: true,
  /**
   * Leave empty to use the client-side review + WhatsApp handoff flow.
   * Set an API route or webhook URL (e.g., "/api/bookings") to submit directly to a backend.
   */
  bookingEndpoint: "",
  whatsappNumber: WHATSAPP_NUMBER,
  location: "Private Studio Suite, Demo District (Placeholder Address)",
  locationNote: "By prior appointment only — exact studio address shared upon confirmation.",
  phone: "+91 00000 00000 (Demo Placeholder)",
  email: "concierge@velvetnails-demo.example",
  instagramHandle: "@velvetnails.studio (Placeholder)",
  /**
   * Leave empty until a real Instagram profile URL is supplied.
   */
  instagramUrl: "",
  openingHours: [
    { days: "Tuesday – Saturday", hours: "10:30 AM – 7:30 PM (Sample)" },
    { days: "Sunday", hours: "11:00 AM – 5:00 PM (Sample)" },
    { days: "Monday", hours: "Closed (Sample)" },
  ],
  navItems: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ],
  nailLengths: [
    "Natural / Short",
    "Short Almond / Oval",
    "Medium Almond / Coffin",
    "Long / Custom Extension",
  ],
  preferredTimeSlots: [
    "10:30 AM — Morning",
    "12:30 PM — Midday",
    "02:30 PM — Afternoon",
    "04:30 PM — Late Afternoon",
    "06:00 PM — Evening",
  ],
};
