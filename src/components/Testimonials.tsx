import { RevealSection } from "@/components/MotionPrimitives";
import { sampleTestimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section className="border-b border-[#28201F]/10 bg-[#FCFAF7] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <RevealSection>
          <div className="flex flex-col justify-between gap-5 border-b border-[#28201F]/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#B77D83]" aria-hidden="true" />
                <span className="editorial-label text-[#B77D83]">
                  SAMPLE REVIEWS · DEMO SHOWCASE
                </span>
              </div>
              <h2 className="font-serif text-3xl font-normal tracking-[-0.015em] text-[#28201F] sm:text-5xl">
                Words &amp; Impressions.
              </h2>
            </div>

            <p className="max-w-md border border-[#B89A69]/40 bg-[#F8F5F0] px-4 py-2.5 text-xs leading-relaxed text-[#81736D]">
              Sample testimonials shown for layout demonstration only. These are
              illustrative copy examples, not verified customer reviews.
            </p>
          </div>
        </RevealSection>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {sampleTestimonials.map((item, index) => (
            <RevealSection key={item.id} delay={index * 0.08}>
              <figure className="flex h-full flex-col justify-between border border-[#28201F]/12 bg-[#F8F5F0] p-7 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#B77D83]">
                      Sample Demo Copy
                    </span>
                    <span className="font-serif text-2xl leading-none text-[#B89A69]">
                      &ldquo;
                    </span>
                  </div>
                  <blockquote className="mt-5 font-serif text-xl leading-relaxed text-[#28201F] sm:text-[1.35rem]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-8 border-t border-[#28201F]/10 pt-4">
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#28201F]">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs text-[#81736D]">{item.serviceTag}</p>
                </figcaption>
              </figure>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
