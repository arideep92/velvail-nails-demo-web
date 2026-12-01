import { siteConfig } from "@/config/site";
import { formatReadableDate } from "@/lib/utils";
import type { BookingFormValues } from "@/lib/validation";

export interface BookingSubmissionResult {
  mode: "backend" | "whatsapp-handoff";
  whatsappMessage: string;
  whatsappUrl: string | null;
  whatsappConfigured: boolean;
  submittedAt: string;
}

/**
 * Strips non-digits and checks whether a real WhatsApp business number is configured.
 * Rejects empty strings and obvious placeholder all-zero numbers.
 */
export function sanitizeWhatsAppNumber(raw: string): string {
  return raw.replace(/\D/g, "");
}

export function isWhatsAppConfigured(rawNumber: string = siteConfig.whatsappNumber): boolean {
  const digits = sanitizeWhatsAppNumber(rawNumber);
  if (digits.length < 10 || digits.length > 15) return false;
  if (/^0+$/.test(digits) || /^910+$/.test(digits)) return false;
  return true;
}

export function buildWhatsAppBookingMessage(details: Partial<BookingFormValues>): string {
  const name = details.fullName?.trim() || "[Your Name]";
  const phone = details.phone?.trim() || "[Your Phone]";
  const service = details.service?.trim() || "[Selected Service]";
  const date = details.preferredDate
    ? formatReadableDate(details.preferredDate)
    : "[Preferred Date]";
  const time = details.preferredTime?.trim() || "[Preferred Time]";
  const length = details.nailLength?.trim();
  const design = details.designDescription?.trim() || "[Design / Reference Idea]";
  const notes = details.additionalNotes?.trim();

  const lines = [
    `Hello ${siteConfig.brandName}!`,
    "",
    "I'd like to request an appointment.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Service: ${service}`,
    `Preferred date: ${date}`,
    `Preferred time: ${time}`,
  ];

  if (length) {
    lines.push(`Nail length preference: ${length}`);
  }

  lines.push(`Design preferences: ${design}`);

  if (notes) {
    lines.push(`Additional notes: ${notes}`);
  }

  lines.push("", "Please let me know your availability.", "", "Thank you!");
  return lines.join("\n");
}

export function buildWhatsAppUrl(
  message: string,
  rawNumber: string = siteConfig.whatsappNumber
): string | null {
  if (!isWhatsAppConfigured(rawNumber)) {
    return null;
  }
  const digits = sanitizeWhatsAppNumber(rawNumber);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Configurable booking submission handler.
 * - When `siteConfig.bookingEndpoint` is configured, posts JSON to the backend endpoint.
 * - Otherwise, prepares a review + WhatsApp handoff payload without pretending
 *   that data was persisted to a live salon database.
 */
export async function submitBookingRequest(
  values: BookingFormValues
): Promise<BookingSubmissionResult> {
  const whatsappMessage = buildWhatsAppBookingMessage(values);
  const whatsappConfigured = isWhatsAppConfigured(siteConfig.whatsappNumber);
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage, siteConfig.whatsappNumber);

  if (siteConfig.bookingEndpoint) {
    const response = await fetch(siteConfig.bookingEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      throw new Error("Unable to submit appointment request right now. Please try WhatsApp.");
    }

    return {
      mode: "backend",
      whatsappMessage,
      whatsappUrl,
      whatsappConfigured,
      submittedAt: new Date().toISOString(),
    };
  }

  // Brief simulated processing pause so UI feedback feels deliberate without fake persistence.
  await new Promise((resolve) => setTimeout(resolve, 250));

  return {
    mode: "whatsapp-handoff",
    whatsappMessage,
    whatsappUrl,
    whatsappConfigured,
    submittedAt: new Date().toISOString(),
  };
}
