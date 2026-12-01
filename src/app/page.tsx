import { About } from "@/components/About";
import { AppointmentSteps } from "@/components/AppointmentSteps";
import { Benefits } from "@/components/Benefits";
import { BookingSection } from "@/components/BookingSection";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Benefits />
        <AppointmentSteps />
        <Testimonials />
        <BookingSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
