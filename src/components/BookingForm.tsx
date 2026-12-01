"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Check,
  Copy,
  Edit3,
  Loader2,
  MessageCircle,
  Send,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { nailServices } from "@/data/services";
import {
  submitBookingRequest,
  type BookingSubmissionResult,
} from "@/lib/booking";
import { formatReadableDate, getTodayIsoDate } from "@/lib/utils";
import { bookingFormSchema, type BookingFormValues } from "@/lib/validation";

interface BookingFormProps {
  selectedService?: string;
}

const subscribeNoop = () => () => {};
const getEmptyDate = () => "";

export function BookingForm({ selectedService }: BookingFormProps) {
  const [submission, setSubmission] = useState<BookingSubmissionResult | null>(
    null
  );
  const [submittedValues, setSubmittedValues] =
    useState<BookingFormValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [whatsappNotice, setWhatsappNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const minDate = useSyncExternalStore(
    subscribeNoop,
    getTodayIsoDate,
    getEmptyDate
  );

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      service: selectedService || nailServices[0]?.name || "",
      preferredDate: "",
      preferredTime: "",
      nailLength: "",
      designDescription: "",
      additionalNotes: "",
    },
  });

  useEffect(() => {
    const onSelectService = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setValue("service", customEvent.detail, { shouldValidate: true });
        setSubmission(null);
      }
    };

    const onSelectLook = (event: Event) => {
      const customEvent = event as CustomEvent<{
        service?: string;
        design?: string;
      }>;
      if (customEvent.detail?.service) {
        setValue("service", customEvent.detail.service, {
          shouldValidate: true,
        });
      }
      if (customEvent.detail?.design) {
        setValue("designDescription", customEvent.detail.design, {
          shouldValidate: true,
        });
      }
      setSubmission(null);
    };

    window.addEventListener("velvet:select-service", onSelectService);
    window.addEventListener("velvet:select-look", onSelectLook);
    return () => {
      window.removeEventListener("velvet:select-service", onSelectService);
      window.removeEventListener("velvet:select-look", onSelectLook);
    };
  }, [setValue]);

  const onSubmit = async (values: BookingFormValues) => {
    setSubmitError(null);
    setWhatsappNotice(null);
    try {
      const result = await submitBookingRequest(values);
      setSubmittedValues(values);
      setSubmission(result);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong while preparing your request."
      );
    }
  };

  const handleOpenWhatsApp = () => {
    if (!submission) return;
    if (!submission.whatsappUrl) {
      setWhatsappNotice(
        "WhatsApp number is not configured yet (demo placeholder mode). Set WHATSAPP_NUMBER in src/config/site.ts with digits including country code (e.g. \"919876543210\") to enable one-click WhatsApp sending. You can copy the prepared message below in the meantime."
      );
      return;
    }
    setWhatsappNotice(null);
    window.open(submission.whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyMessage = async () => {
    if (!submission) return;
    try {
      await navigator.clipboard.writeText(submission.whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setWhatsappNotice("Unable to copy automatically — please select and copy the message text manually.");
    }
  };

  if (submission && submittedValues) {
    return (
      <div
        role="region"
        aria-live="polite"
        aria-label="Appointment request review"
        className="border border-[#28201F]/15 bg-[#FCFAF7] p-6 sm:p-9"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#28201F]/10 pb-5">
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B77D83]">
              {submission.mode === "backend"
                ? "Request Received"
                : "Step 2 — Review & Send via WhatsApp"}
            </p>
            <h3 className="mt-1.5 font-serif text-3xl text-[#28201F]">
              {submission.mode === "backend"
                ? "Appointment Request Logged"
                : "Your Request is Ready to Send"}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmission(null);
              setWhatsappNotice(null);
            }}
            className="inline-flex items-center gap-1.5 border border-[#28201F]/20 px-3.5 py-2 text-xs font-medium tracking-[0.14em] uppercase text-[#28201F] transition-colors hover:bg-[#F1E4E2]"
          >
            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit</span>
          </button>
        </div>

        <div className="mt-5 border border-[#B89A69]/50 bg-[#F8F5F0] p-4 text-xs leading-relaxed text-[#28201F]">
          {submission.mode === "backend" ? (
            <p>
              Your appointment request has been submitted. A studio response
              will confirm your slot directly—submitting a request does not
              automatically guarantee availability.
            </p>
          ) : (
            <p>
              <strong>Important:</strong> No booking has been saved to a live
              database in this demo. To complete your appointment request, click{" "}
              <strong>Send via WhatsApp</strong> below and send the pre-filled
              message to confirm availability directly.
            </p>
          )}
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 border-b border-[#28201F]/10 pb-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[11px] tracking-[0.16em] uppercase text-[#81736D]">
              Name
            </dt>
            <dd className="mt-1 font-medium text-[#28201F]">
              {submittedValues.fullName}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.16em] uppercase text-[#81736D]">
              Phone
            </dt>
            <dd className="mt-1 font-medium text-[#28201F]">
              {submittedValues.phone}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.16em] uppercase text-[#81736D]">
              Desired Service
            </dt>
            <dd className="mt-1 font-medium text-[#28201F]">
              {submittedValues.service}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.16em] uppercase text-[#81736D]">
              Preferred Date &amp; Time
            </dt>
            <dd className="mt-1 font-medium text-[#28201F]">
              {formatReadableDate(submittedValues.preferredDate)} ·{" "}
              {submittedValues.preferredTime}
            </dd>
          </div>
          {submittedValues.nailLength && (
            <div>
              <dt className="text-[11px] tracking-[0.16em] uppercase text-[#81736D]">
                Nail Length
              </dt>
              <dd className="mt-1 text-[#28201F]">
                {submittedValues.nailLength}
              </dd>
            </div>
          )}
          {submittedValues.email && (
            <div>
              <dt className="text-[11px] tracking-[0.16em] uppercase text-[#81736D]">
                Email
              </dt>
              <dd className="mt-1 text-[#28201F]">{submittedValues.email}</dd>
            </div>
          )}
          <div className="sm:col-span-2">
            <dt className="text-[11px] tracking-[0.16em] uppercase text-[#81736D]">
              Design / Reference Description
            </dt>
            <dd className="mt-1 text-[#28201F]">
              {submittedValues.designDescription}
            </dd>
          </div>
        </dl>

        {/* Generated WhatsApp Message Preview */}
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#81736D]">
              Prepared WhatsApp Message
            </span>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#381D28] underline underline-offset-4 hover:text-[#B77D83]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Message</span>
                </>
              )}
            </button>
          </div>
          <pre className="mt-2.5 max-h-48 overflow-y-auto whitespace-pre-wrap border border-[#28201F]/12 bg-[#F8F5F0] p-4 font-sans text-xs leading-relaxed text-[#28201F]">
            {submission.whatsappMessage}
          </pre>
        </div>

        {whatsappNotice && (
          <div
            role="status"
            className="mt-4 border border-[#B77D83]/60 bg-[#F1E4E2]/55 p-3.5 text-xs leading-relaxed text-[#28201F]"
          >
            {whatsappNotice}
          </div>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleOpenWhatsApp}
            className="inline-flex flex-1 items-center justify-center gap-2 bg-[#28201F] px-6 py-4 text-xs font-medium tracking-[0.18em] uppercase text-[#F8F5F0] transition-colors hover:bg-[#381D28]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>
              {submission.whatsappConfigured
                ? "Send via WhatsApp"
                : "Send via WhatsApp (Demo Notice)"}
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmission(null);
              setWhatsappNotice(null);
            }}
            className="inline-flex items-center justify-center border border-[#28201F]/25 px-5 py-4 text-xs font-medium tracking-[0.18em] uppercase text-[#28201F] transition-colors hover:bg-[#F1E4E2]/60"
          >
            Modify Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Appointment request form"
      className="border border-[#28201F]/15 bg-[#FCFAF7] p-6 sm:p-9"
    >
      <div className="border-b border-[#28201F]/10 pb-5">
        <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B77D83]">
          Appointment Request Form
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-[#81736D]">
          Submitting prepares a structured request and WhatsApp message. An
          appointment is only confirmed once availability is approved directly.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label
            htmlFor="booking-full-name"
            className="block text-xs font-medium tracking-[0.14em] uppercase text-[#28201F]"
          >
            Full Name <span className="text-[#B77D83]">*</span>
          </label>
          <input
            id="booking-full-name"
            type="text"
            autoComplete="name"
            placeholder="e.g., Ananya Sharma"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "error-full-name" : undefined}
            {...register("fullName")}
            className="mt-2 w-full border border-[#28201F]/20 bg-[#F8F5F0] px-4 py-3 text-sm text-[#28201F] placeholder:text-[#81736D]/60 focus:border-[#381D28] focus:outline-none"
          />
          {errors.fullName && (
            <p id="error-full-name" role="alert" className="mt-1.5 text-xs text-[#9E3B46]">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="booking-phone"
            className="block text-xs font-medium tracking-[0.14em] uppercase text-[#28201F]"
          >
            Phone Number (India) <span className="text-[#B77D83]">*</span>
          </label>
          <input
            id="booking-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-phone" : undefined}
            {...register("phone")}
            className="mt-2 w-full border border-[#28201F]/20 bg-[#F8F5F0] px-4 py-3 text-sm text-[#28201F] placeholder:text-[#81736D]/60 focus:border-[#381D28] focus:outline-none"
          />
          {errors.phone && (
            <p id="error-phone" role="alert" className="mt-1.5 text-xs text-[#9E3B46]">
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor="booking-email"
            className="block text-xs font-medium tracking-[0.14em] uppercase text-[#28201F]"
          >
            Email Address <span className="text-[#81736D] normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="booking-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "error-email" : undefined}
            {...register("email")}
            className="mt-2 w-full border border-[#28201F]/20 bg-[#F8F5F0] px-4 py-3 text-sm text-[#28201F] placeholder:text-[#81736D]/60 focus:border-[#381D28] focus:outline-none"
          />
          {errors.email && (
            <p id="error-email" role="alert" className="mt-1.5 text-xs text-[#9E3B46]">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Desired Service */}
        <div className="sm:col-span-2">
          <label
            htmlFor="booking-service"
            className="block text-xs font-medium tracking-[0.14em] uppercase text-[#28201F]"
          >
            Desired Service <span className="text-[#B77D83]">*</span>
          </label>
          <select
            id="booking-service"
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "error-service" : undefined}
            {...register("service")}
            className="mt-2 w-full border border-[#28201F]/20 bg-[#F8F5F0] px-4 py-3 text-sm text-[#28201F] focus:border-[#381D28] focus:outline-none"
          >
            {nailServices.map((service) => (
              <option key={service.id} value={service.name}>
                {service.name}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="error-service" role="alert" className="mt-1.5 text-xs text-[#9E3B46]">
              {errors.service.message}
            </p>
          )}
        </div>

        {/* Preferred Date */}
        <div>
          <label
            htmlFor="booking-date"
            className="block text-xs font-medium tracking-[0.14em] uppercase text-[#28201F]"
          >
            Preferred Date <span className="text-[#B77D83]">*</span>
          </label>
          <input
            id="booking-date"
            type="date"
            min={minDate}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={errors.preferredDate ? "error-date" : undefined}
            {...register("preferredDate")}
            className="mt-2 w-full border border-[#28201F]/20 bg-[#F8F5F0] px-4 py-3 text-sm text-[#28201F] focus:border-[#381D28] focus:outline-none"
          />
          {errors.preferredDate && (
            <p id="error-date" role="alert" className="mt-1.5 text-xs text-[#9E3B46]">
              {errors.preferredDate.message}
            </p>
          )}
        </div>

        {/* Preferred Time */}
        <div>
          <label
            htmlFor="booking-time"
            className="block text-xs font-medium tracking-[0.14em] uppercase text-[#28201F]"
          >
            Preferred Time <span className="text-[#B77D83]">*</span>
          </label>
          <select
            id="booking-time"
            aria-invalid={Boolean(errors.preferredTime)}
            aria-describedby={errors.preferredTime ? "error-time" : undefined}
            {...register("preferredTime")}
            className="mt-2 w-full border border-[#28201F]/20 bg-[#F8F5F0] px-4 py-3 text-sm text-[#28201F] focus:border-[#381D28] focus:outline-none"
          >
            <option value="">Select a time window</option>
            {siteConfig.preferredTimeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p id="error-time" role="alert" className="mt-1.5 text-xs text-[#9E3B46]">
              {errors.preferredTime.message}
            </p>
          )}
        </div>

        {/* Nail Length Preference */}
        <div className="sm:col-span-2">
          <label
            htmlFor="booking-length"
            className="block text-xs font-medium tracking-[0.14em] uppercase text-[#28201F]"
          >
            Nail Length Preference{" "}
            <span className="text-[#81736D] normal-case tracking-normal">(optional)</span>
          </label>
          <select
            id="booking-length"
            {...register("nailLength")}
            className="mt-2 w-full border border-[#28201F]/20 bg-[#F8F5F0] px-4 py-3 text-sm text-[#28201F] focus:border-[#381D28] focus:outline-none"
          >
            <option value="">No preference / decide during consultation</option>
            {siteConfig.nailLengths.map((len) => (
              <option key={len} value={len}>
                {len}
              </option>
            ))}
          </select>
        </div>

        {/* Design / Reference Description */}
        <div className="sm:col-span-2">
          <label
            htmlFor="booking-design"
            className="block text-xs font-medium tracking-[0.14em] uppercase text-[#28201F]"
          >
            Nail Design / Reference Description <span className="text-[#B77D83]">*</span>
          </label>
          <textarea
            id="booking-design"
            rows={3}
            placeholder="Describe your colour palette, nail shape, reference inspiration, or occasion..."
            aria-invalid={Boolean(errors.designDescription)}
            aria-describedby={errors.designDescription ? "error-design" : undefined}
            {...register("designDescription")}
            className="mt-2 w-full border border-[#28201F]/20 bg-[#F8F5F0] px-4 py-3 text-sm text-[#28201F] placeholder:text-[#81736D]/60 focus:border-[#381D28] focus:outline-none"
          />
          {errors.designDescription && (
            <p id="error-design" role="alert" className="mt-1.5 text-xs text-[#9E3B46]">
              {errors.designDescription.message}
            </p>
          )}
        </div>

        {/* Additional Notes */}
        <div className="sm:col-span-2">
          <label
            htmlFor="booking-notes"
            className="block text-xs font-medium tracking-[0.14em] uppercase text-[#28201F]"
          >
            Additional Notes{" "}
            <span className="text-[#81736D] normal-case tracking-normal">(optional — e.g., existing gel removal)</span>
          </label>
          <textarea
            id="booking-notes"
            rows={2}
            placeholder="Mention if you currently have gel polish or extensions that need gentle removal..."
            aria-invalid={Boolean(errors.additionalNotes)}
            aria-describedby={errors.additionalNotes ? "error-notes" : undefined}
            {...register("additionalNotes")}
            className="mt-2 w-full border border-[#28201F]/20 bg-[#F8F5F0] px-4 py-3 text-sm text-[#28201F] placeholder:text-[#81736D]/60 focus:border-[#381D28] focus:outline-none"
          />
          {errors.additionalNotes && (
            <p id="error-notes" role="alert" className="mt-1.5 text-xs text-[#9E3B46]">
              {errors.additionalNotes.message}
            </p>
          )}
        </div>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mt-5 border border-[#9E3B46]/50 bg-[#F1E4E2]/70 p-3.5 text-xs text-[#9E3B46]"
        >
          {submitError}
        </div>
      )}

      <div className="mt-7">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2.5 bg-[#28201F] px-6 py-4 text-xs font-medium tracking-[0.2em] uppercase text-[#F8F5F0] transition-colors duration-300 hover:bg-[#381D28] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Preparing Request...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Review Appointment Request</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
