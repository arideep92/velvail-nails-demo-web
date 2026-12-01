"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { RevealSection } from "@/components/MotionPrimitives";
import { siteConfig } from "@/config/site";
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppUrl,
  isWhatsAppConfigured,
} from "@/lib/booking";

export function Contact() {
  const [notice, setNotice] = useState<string | null>(null);

  const whatsappConfigured = isWhatsAppConfigured(siteConfig.whatsappNumber);
  const instagramConfigured = Boolean(siteConfig.instagramUrl.trim());

  const handleWhatsAppClick = () => {
    const message = buildWhatsAppBookingMessage({});
    const url = buildWhatsAppUrl(message, siteConfig.whatsappNumber);
    if (!url) {
      setNotice(
        "WhatsApp number is currently in demo placeholder mode. Set WHATSAPP_NUMBER in src/config/site.ts (e.g., \"919876543210\") to open a live WhatsApp chat."
      );
      return;
    }
    setNotice(null);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleInstagramClick = () => {
    if (!instagramConfigured) {
      setNotice(
        "Instagram profile link is a demo placeholder. Add your real Instagram URL to instagramUrl in src/config/site.ts before publishing."
      );
      return;
    }
    setNotice(null);
    window.open(siteConfig.instagramUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="bg-[#F8F5F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <RevealSection>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#B89A69]" aria-hidden="true" />
                <span className="editorial-label">STUDIO DETAILS · DEMO DATA</span>
              </div>
              <h2 className="font-serif text-3xl font-normal tracking-[-0.015em] text-[#28201F] sm:text-5xl">
                Visit &amp; Connect.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#81736D] sm:text-base">
                All studio coordinates below are configurable placeholders for
                demonstration. Update them once in{" "}
                <code className="bg-[#F1E4E2]/70 px-1.5 py-0.5 text-xs text-[#28201F]">
                  src/config/site.ts
                </code>{" "}
                when onboarding a real artist.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="#booking"
                  className="inline-flex items-center justify-center gap-2 bg-[#28201F] px-6 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-[#F8F5F0] transition-colors hover:bg-[#381D28]"
                >
                  <span>Book Appointment</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleWhatsAppClick}
                  className="inline-flex items-center justify-center gap-2 border border-[#28201F]/25 bg-[#FCFAF7] px-5 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-[#28201F] transition-colors hover:border-[#28201F] hover:bg-[#F1E4E2]/60"
                >
                  <MessageCircle className="h-4 w-4 text-[#B77D83]" aria-hidden="true" />
                  <span>
                    {whatsappConfigured ? "Message on WhatsApp" : "WhatsApp (Demo)"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleInstagramClick}
                  className="inline-flex items-center justify-center gap-2 border border-[#28201F]/25 bg-[#FCFAF7] px-5 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-[#28201F] transition-colors hover:border-[#28201F] hover:bg-[#F1E4E2]/60"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-[#B89A69]"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </button>
              </div>

              {notice && (
                <div
                  role="status"
                  className="mt-5 border border-[#B89A69]/60 bg-[#FCFAF7] p-4 text-xs leading-relaxed text-[#28201F]"
                >
                  {notice}
                </div>
              )}
            </RevealSection>
          </div>

          <div className="lg:col-span-7">
            <RevealSection delay={0.08}>
              <div className="grid grid-cols-1 gap-px border border-[#28201F]/12 bg-[#28201F]/12 sm:grid-cols-2">
                <div className="bg-[#FCFAF7] p-6 sm:p-8">
                  <div className="flex items-center gap-2.5 text-xs font-medium tracking-[0.18em] uppercase text-[#81736D]">
                    <MapPin className="h-4 w-4 text-[#B77D83]" aria-hidden="true" />
                    <span>Studio Location</span>
                  </div>
                  <p className="mt-3 font-serif text-xl text-[#28201F]">
                    {siteConfig.location}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#81736D]">
                    {siteConfig.locationNote}
                  </p>
                </div>

                <div className="bg-[#FCFAF7] p-6 sm:p-8">
                  <div className="flex items-center gap-2.5 text-xs font-medium tracking-[0.18em] uppercase text-[#81736D]">
                    <Phone className="h-4 w-4 text-[#B77D83]" aria-hidden="true" />
                    <span>Phone &amp; WhatsApp</span>
                  </div>
                  <p className="mt-3 font-serif text-xl text-[#28201F]">
                    {siteConfig.phone}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#81736D]">
                    WhatsApp:{" "}
                    {whatsappConfigured
                      ? `+${siteConfig.whatsappNumber}`
                      : "Not configured yet (placeholder)"}
                  </p>
                </div>

                <div className="bg-[#FCFAF7] p-6 sm:p-8">
                  <div className="flex items-center gap-2.5 text-xs font-medium tracking-[0.18em] uppercase text-[#81736D]">
                    <Mail className="h-4 w-4 text-[#B77D83]" aria-hidden="true" />
                    <span>Email &amp; Social</span>
                  </div>
                  <p className="mt-3 break-all font-serif text-xl text-[#28201F]">
                    {siteConfig.email}
                  </p>
                  <p className="mt-2 text-xs text-[#81736D]">
                    Instagram: {siteConfig.instagramHandle}
                  </p>
                </div>

                <div className="bg-[#FCFAF7] p-6 sm:p-8">
                  <div className="flex items-center gap-2.5 text-xs font-medium tracking-[0.18em] uppercase text-[#81736D]">
                    <Clock className="h-4 w-4 text-[#B77D83]" aria-hidden="true" />
                    <span>Opening Hours</span>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {siteConfig.openingHours.map((slot) => (
                      <li
                        key={slot.days}
                        className="flex items-baseline justify-between gap-2 text-xs"
                      >
                        <span className="font-medium text-[#28201F]">{slot.days}</span>
                        <span className="text-[#81736D]">{slot.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </div>
    </section>
  );
}
