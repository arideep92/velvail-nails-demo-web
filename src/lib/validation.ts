import { z } from "zod";
import { getTodayIsoDate } from "@/lib/utils";

/**
 * Validates Indian mobile numbers in common user formats:
 * - 9876543210
 * - +91 98765 43210
 * - 09876543210
 */
export function normalizeIndianPhone(raw: string): string {
  const digitsOnly = raw.replace(/[\s\-().+]/g, "");
  if (digitsOnly.startsWith("91") && digitsOnly.length === 12) {
    return digitsOnly.slice(2);
  }
  if (digitsOnly.startsWith("0") && digitsOnly.length === 11) {
    return digitsOnly.slice(1);
  }
  return digitsOnly;
}

export function isValidIndianPhone(raw: string): boolean {
  const normalized = normalizeIndianPhone(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

export const bookingFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number.")
    .refine(
      isValidIndianPhone,
      "Please enter a valid 10-digit Indian mobile number (e.g., +91 98765 43210)."
    ),
  email: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      "Please enter a valid email address or leave this field blank."
    ),
  service: z
    .string()
    .trim()
    .min(1, "Please select your desired service."),
  preferredDate: z
    .string()
    .trim()
    .min(1, "Please select a preferred appointment date.")
    .refine(
      (dateStr) => /^\d{4}-\d{2}-\d{2}$/.test(dateStr) && dateStr >= getTodayIsoDate(),
      "Preferred appointment date cannot be in the past."
    ),
  preferredTime: z
    .string()
    .trim()
    .min(1, "Please choose a preferred appointment time."),
  nailLength: z.string().trim().optional(),
  designDescription: z
    .string()
    .trim()
    .min(6, "Please briefly describe your nail design or reference idea.")
    .max(500, "Description must be 500 characters or fewer."),
  additionalNotes: z
    .string()
    .trim()
    .max(400, "Additional notes must be 400 characters or fewer.")
    .optional(),
});

export type BookingFormValues = z.infer<typeof bookingFormSchema>;
