"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { RevealSection } from "@/components/MotionPrimitives";
import { formatServicePrice, nailServices } from "@/data/services";

function handleSelectService(serviceName: string) {
  window.dispatchEvent(
    new CustomEvent("velvet:select-service", { detail: serviceName })
  );
  const bookingEl = document.getElementById("booking");
  if (bookingEl) {
    bookingEl.scrollIntoView({ behavior: "smooth" });
  }
}

export function Services() {
  return (
    <section
      id="services"
      className="border-b border-[#28201F]/10 bg-[#F8F5F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <RevealSection>
          <div className="flex flex-col justify-between gap-6 border-b border-[#28201F]/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#B89A69]" aria-hidden="true" />
                <span className="editorial-label">THE SERVICE MENU</span>
              </div>
              <h2 className="font-serif text-3xl font-normal tracking-[-0.015em] text-[#28201F] sm:text-5xl">
                Crafted Manicures &amp; Nail Art.
              </h2>
            </div>

            <div className="max-w-md space-y-1.5">
              <p className="text-sm leading-relaxed text-[#81736D]">
                Every service includes careful nail preparation, unhurried shaping,
                and thoughtful finishing tailored to your natural nail health.
              </p>
              <p className="text-xs font-medium tracking-[0.06em] text-[#B77D83]">
                Sample demonstration prices in INR — illustrative only, not actual market quotations.
              </p>
            </div>
          </div>
        </RevealSection>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {nailServices.map((service, index) => (
            <RevealSection key={service.id} delay={index * 0.05}>
              <article className="group flex h-full flex-col border border-[#28201F]/12 bg-[#FCFAF7] transition-colors duration-300 hover:border-[#B77D83]/60">
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#28201F]/10 bg-[#F1E4E2]/40">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3.5 top-3.5 bg-[#F8F5F0]/92 px-2.5 py-1 text-[11px] font-medium tracking-[0.18em] text-[#28201F]">
                    {service.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-2xl font-normal text-[#28201F]">
                        {service.name}
                      </h3>
                      <span className="shrink-0 font-serif text-xl font-medium text-[#381D28]">
                        {formatServicePrice(service)}
                      </span>
                    </div>

                    <p className="mt-1 text-[11px] tracking-[0.14em] uppercase text-[#81736D]">
                      {service.duration} · Demo Price
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#81736D]">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-1.5 border-t border-[#28201F]/8 pt-4">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-[#28201F]/80"
                        >
                          <span
                            className="h-1 w-1 rounded-full bg-[#B89A69]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => handleSelectService(service.name)}
                      className="inline-flex w-full items-center justify-between border border-[#28201F]/20 px-4 py-3 text-xs font-medium tracking-[0.18em] uppercase text-[#28201F] transition-colors duration-300 hover:border-[#28201F] hover:bg-[#28201F] hover:text-[#F8F5F0]"
                    >
                      <span>Request {service.name}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
