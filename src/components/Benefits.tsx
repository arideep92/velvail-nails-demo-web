import { RevealSection } from "@/components/MotionPrimitives";

const benefits = [
  {
    number: "01",
    title: "Personalised Designs",
    description:
      "Every manicure begins with a conversation around your personal style, wardrobe tones, nail shape, and the mood you want to wear.",
  },
  {
    number: "02",
    title: "Attention to Detail",
    description:
      "Clean cuticle refinement, balanced apex shaping, and crisp brushwork ensure each nail looks considered from every angle.",
  },
  {
    number: "03",
    title: "Thoughtful Nail Care",
    description:
      "Prep and removal are approached gently and patiently, prioritising natural nail comfort alongside lasting aesthetic polish.",
  },
  {
    number: "04",
    title: "A Personal Appointment Experience",
    description:
      "Private, unhurried one-on-one sessions designed to feel calm, attentive, and free from crowded salon rush.",
  },
];

export function Benefits() {
  return (
    <section className="border-b border-[#28201F]/10 bg-[#F1E4E2]/45 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <RevealSection>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#B77D83]" aria-hidden="true" />
                <span className="editorial-label text-[#B77D83]">WHY VELVET NAILS</span>
              </div>
              <h2 className="font-serif text-3xl font-normal leading-[1.1] tracking-[-0.015em] text-[#28201F] sm:text-5xl">
                An Experience Worth Taking Time For.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-[#81736D] sm:text-base">
                Great nail artistry feels effortless when it is never rushed.
                Every appointment balances quiet care with bespoke visual
                craftsmanship.
              </p>
            </RevealSection>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#28201F]/12 border-y border-[#28201F]/12">
              {benefits.map((benefit, index) => (
                <RevealSection key={benefit.number} delay={index * 0.06}>
                  <div className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <div className="sm:col-span-2">
                      <span className="font-serif text-2xl text-[#B89A69]">
                        {benefit.number}
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="font-serif text-2xl font-normal text-[#28201F]">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#81736D]">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
