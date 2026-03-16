import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import AppointmentForm from "@/components/AppointmentForm";
import LocationSection from "@/components/LocationSection";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <Gallery />
      <AppointmentForm />
      <LocationSection />
      <FAQ />
      <Footer />
    </>
  );
}
