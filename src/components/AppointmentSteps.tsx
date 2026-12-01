import { RevealSection } from "@/components/MotionPrimitives";

const steps = [
  {
    number: "01",
    title: "Choose Your Service",
    description: "Explore the available nail services.",
    detail:
      "Select from natural manicures, BIAB reinforcement, extensions, or bespoke nail art based on your desired finish.",
  },
  {
    number: "02",
    title: "Share Your Inspiration",
    description:
      "Bring your favourite references or describe your preferred look.",
    detail:
      "Let us know your preferred nail shape, tone palette, or outfit mood so the session is prepared around your aesthetic.",
  },
  {
    number: "03",
    title: "Confirm Your Appointment",
    description:
      "Send an appointment request and receive confirmation directly.",
    detail:
      "Your preferred date and time are reviewed directly before confirming availability and sharing studio check-in notes.",
  },
];

export function AppointmentSteps() {
  return (
    <section
      id="experience"
      className="border-b border-[#28201F]/10 bg-[#381D28] py-20 text-[#F8F5F0] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <RevealSection>
          <div className="flex flex-col justify-between gap-6 border-b border-[#F8F5F0]/15 pb-10 lg:flex-row lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#B89A69]" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.22em] uppercase text-[#B89A69]">
                  THE APPOINTMENT EXPERIENCE
                </span>
              </div>
              <h2 className="font-serif text-3xl font-normal tracking-[-0.015em] text-[#F8F5F0] sm:text-5xl">
                Three Calm Steps to Your Set.
              </h2>
            </div>

            <p className="max-w-md text-xs leading-relaxed text-[#F1E4E2]/80 sm:text-sm">
              Please note: submitting an appointment request or sending an
              inquiry does not automatically confirm a slot until availability
              is confirmed directly.
            </p>
          </div>
        </RevealSection>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <RevealSection key={step.number} delay={index * 0.08}>
              <div className="flex h-full flex-col justify-between border border-[#F8F5F0]/15 bg-[#F8F5F0]/[0.03] p-7 sm:p-8">
                <div>
                  <span className="font-serif text-4xl font-normal text-[#B89A69]">
                    {step.number}
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-normal text-[#F8F5F0]">
                    {step.number} — {step.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium text-[#F1E4E2]">
                    {step.description}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#F1E4E2]/70">
                    {step.detail}
                  </p>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
