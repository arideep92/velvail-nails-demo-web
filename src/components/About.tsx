import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { ImageReveal, RevealSection } from "@/components/MotionPrimitives";

export function About() {
  return (
    <section
      id="about"
      className="border-b border-[#28201F]/10 bg-[#FCFAF7] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Image */}
          <div className="lg:col-span-5">
            <ImageReveal>
              <div className="relative border border-[#28201F]/10 bg-[#F1E4E2]/35 p-2.5 sm:p-3.5">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src="/images/artist-working.jpg"
                    alt="Independent nail artist carefully detailing a manicure in a serene studio setting"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </ImageReveal>
          </div>

          {/* Editorial Introduction */}
          <div className="lg:col-span-7">
            <RevealSection>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#B77D83]" aria-hidden="true" />
                <span className="editorial-label text-[#B77D83]">THE ARTIST</span>
              </div>

              <h2 className="font-serif text-3xl font-normal leading-[1.1] tracking-[-0.015em] text-[#28201F] sm:text-5xl">
                Beauty in Every Detail.
              </h2>

              <p className="mt-7 max-w-xl text-base leading-relaxed text-[#28201F]/90 sm:text-lg">
                VELVET NAILS is an independent nail artistry concept built around
                thoughtful design, personal expression, and attention to detail.
                Every appointment is an opportunity to create something that
                feels uniquely yours.
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#81736D] sm:text-base">
                Rather than rushing through standard templates, each session is
                paced around clean preparation, balanced nail architecture, and
                quiet collaboration—translating fabrics, jewellery, and personal
                moods into wearable finishes.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6 border-t border-[#28201F]/10 pt-8">
                <a
                  href="#services"
                  className="group inline-flex items-center gap-2.5 border border-[#28201F] px-6 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-[#28201F] transition-colors duration-300 hover:bg-[#28201F] hover:text-[#F8F5F0]"
                >
                  <span>Discover the Studio</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <span className="text-xs tracking-[0.14em] uppercase text-[#81736D]">
                  Concept studio profile · Demo copy
                </span>
              </div>
            </RevealSection>
          </div>
        </div>
      </div>
    </section>
  );
}
