import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HeroEntrance } from "@/components/MotionPrimitives";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#28201F]/10 bg-[#F8F5F0]"
    >
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:px-12 lg:pb-24 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6">
            <HeroEntrance>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#B89A69]" aria-hidden="true" />
                <p className="editorial-label text-[#81736D]">
                  Independent Nail Artistry · Demo Showcase
                </p>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.08}>
              <h1 className="font-serif text-[2.75rem] font-normal leading-[1.03] tracking-[-0.02em] text-[#28201F] sm:text-6xl lg:text-[4.35rem]">
                Your Nails.
                <br />
                <span className="italic text-[#381D28]">Your Signature.</span>
              </h1>
            </HeroEntrance>

            <HeroEntrance delay={0.16}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#81736D] sm:text-lg">
                Thoughtfully designed nail experiences, where every detail is an
                expression of your personal style.
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.24}>
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
                <a
                  href="#booking"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#28201F] px-7 py-4 text-xs font-medium tracking-[0.2em] uppercase text-[#F8F5F0] transition-colors duration-300 hover:bg-[#381D28]"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#gallery"
                  className="inline-flex items-center justify-center border border-[#28201F]/25 bg-transparent px-7 py-4 text-xs font-medium tracking-[0.2em] uppercase text-[#28201F] transition-colors duration-300 hover:border-[#28201F] hover:bg-[#F1E4E2]/60"
                >
                  Explore Our Work
                </a>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.32}>
              <div className="mt-12 border-t border-[#28201F]/10 pt-6">
                <dl className="grid grid-cols-2 gap-6 sm:grid-cols-3">
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#81736D]">
                      Approach
                    </dt>
                    <dd className="mt-1 font-serif text-lg text-[#28201F]">
                      Unhurried &amp; Bespoke
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#81736D]">
                      Focus
                    </dt>
                    <dd className="mt-1 font-serif text-lg text-[#28201F]">
                      Refined Nail Care
                    </dd>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#81736D]">
                      Booking
                    </dt>
                    <dd className="mt-1 font-serif text-lg text-[#28201F]">
                      By Appointment
                    </dd>
                  </div>
                </dl>
              </div>
            </HeroEntrance>
          </div>

          {/* Editorial Photography Column */}
          <div className="lg:col-span-6">
            <HeroEntrance delay={0.14}>
              <div className="relative mx-auto max-w-md lg:ml-auto lg:max-w-none">
                {/* Subtle architectural offset border */}
                <div
                  className="pointer-events-none absolute -bottom-3 -right-3 hidden h-full w-full border border-[#B89A69]/45 sm:block"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden border border-[#28201F]/10 bg-[#F1E4E2]/40">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src="/images/hero-nails.jpg"
                      alt="Close-up luxury editorial manicure with natural sheer finish"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between px-1 text-[11px] tracking-[0.16em] uppercase text-[#81736D]">
                  <span>{siteConfig.brandName} Editorial</span>
                  <span>Signature Gel &amp; BIAB</span>
                </div>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </div>
    </section>
  );
}
