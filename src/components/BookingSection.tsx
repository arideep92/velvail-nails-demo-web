"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { RevealSection } from "@/components/MotionPrimitives";
import { BookingForm } from "@/components/BookingForm";
import { siteConfig } from "@/config/site";
import { formatServicePrice, nailServices } from "@/data/services";
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppUrl,
  isWhatsAppConfigured,
} from "@/lib/booking";
import { cn } from "@/lib/utils";

export function BookingSection() {
  const [selectedService, setSelectedService] = useState<string>(
    nailServices[0]?.name || ""
  );
  const [quickWhatsappNotice, setQuickWhatsappNotice] = useState<string | null>(
    null
  );

  useEffect(() => {
    const onSelectService = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setSelectedService(customEvent.detail);
      }
    };
    const onSelectLook = (event: Event) => {
      const customEvent = event as CustomEvent<{ service?: string }>;
      if (customEvent.detail?.service) {
        setSelectedService(customEvent.detail.service);
      }
    };
    window.addEventListener("velvet:select-service", onSelectService);
    window.addEventListener("velvet:select-look", onSelectLook);
    return () => {
      window.removeEventListener("velvet:select-service", onSelectService);
      window.removeEventListener("velvet:select-look", onSelectLook);
    };
  }, []);

  const whatsappConfigured = isWhatsAppConfigured(siteConfig.whatsappNumber);

  const handleQuickWhatsApp = () => {
    const message = buildWhatsAppBookingMessage({
      service: selectedService,
    });
    const url = buildWhatsAppUrl(message, siteConfig.whatsappNumber);
    if (!url) {
      setQuickWhatsappNotice(
        "WhatsApp number is in demo placeholder mode. Fill out the appointment form to preview your exact WhatsApp message, or configure WHATSAPP_NUMBER in src/config/site.ts."
      );
      return;
    }
    setQuickWhatsappNotice(null);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="booking"
      className="border-b border-[#28201F]/10 bg-[#F1E4E2]/45 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Pricing Quick-Select + WhatsApp Direct */}
          <div className="lg:col-span-5">
            <RevealSection>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#B77D83]" aria-hidden="true" />
                <span className="editorial-label text-[#B77D83]">
                  PRICING &amp; APPOINTMENTS
                </span>
              </div>

              <h2 className="font-serif text-3xl font-normal leading-[1.08] tracking-[-0.015em] text-[#28201F] sm:text-5xl">
                Your Next Favourite Set Starts Here.
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-[#81736D] sm:text-base">
                Select a service below to pre-fill your appointment request, or
                reach out directly on WhatsApp to discuss custom designs and
                open slots.
              </p>

              {/* Illustrative Pricing Menu */}
              <div className="mt-8 border border-[#28201F]/12 bg-[#FCFAF7]">
                <div className="flex items-center justify-between border-b border-[#28201F]/10 px-5 py-3.5">
                  <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#81736D]">
                    Select Service
                  </span>
                  <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#B77D83]">
                    Demo Starting Prices
                  </span>
                </div>

                <ul className="divide-y divide-[#28201F]/10">
                  {nailServices.map((service) => {
                    const isSelected = selectedService === service.name;
                    return (
                      <li key={service.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedService(service.name);
                            window.dispatchEvent(
                              new CustomEvent("velvet:select-service", {
                                detail: service.name,
                              })
                            );
                          }}
                          className={cn(
                            "flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors",
                            isSelected
                              ? "bg-[#381D28] text-[#F8F5F0]"
                              : "bg-transparent text-[#28201F] hover:bg-[#F1E4E2]/55"
                          )}
                        >
                          <span className="font-serif text-lg">
                            {service.name}
                          </span>
                          <span
                            className={cn(
                              "font-serif text-base",
                              isSelected ? "text-[#B89A69]" : "text-[#381D28]"
                            )}
                          >
                            {formatServicePrice(service)}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Direct WhatsApp Booking CTA */}
              <div className="mt-6 border border-[#28201F]/12 bg-[#FCFAF7] p-5">
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#28201F]">
                  Prefer WhatsApp Directly?
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#81736D]">
                  Start a message pre-filled with your selected service (
                  <strong className="font-medium text-[#28201F]">
                    {selectedService}
                  </strong>
                  ).
                </p>
                <button
                  type="button"
                  onClick={handleQuickWhatsApp}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-[#28201F] bg-transparent px-5 py-3 text-xs font-medium tracking-[0.18em] uppercase text-[#28201F] transition-colors hover:bg-[#28201F] hover:text-[#F8F5F0]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {whatsappConfigured
                      ? "Book via WhatsApp"
                      : "Preview WhatsApp Booking"}
                  </span>
                </button>

                {quickWhatsappNotice && (
                  <p
                    role="status"
                    className="mt-3 text-xs leading-relaxed text-[#81736D]"
                  >
                    {quickWhatsappNotice}
                  </p>
                )}
              </div>
            </RevealSection>
          </div>

          {/* Right Column: Validated Appointment Request Form */}
          <div className="lg:col-span-7">
            <RevealSection delay={0.08}>
              <BookingForm selectedService={selectedService} />
            </RevealSection>
          </div>
        </div>
      </div>
    </section>
  );
}
