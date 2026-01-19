import Hero from "@/components/hero/Hero";
import Services from "@/components/Services/Services";
import OurApproach from "@/components/approach/OurApproach";
import Testimonial from "@/components/testimonial/Testimonials";
import FAQ from "@/components/faq/FAQ";
import Contact from "@/components/contact/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <OurApproach />
      <Testimonial />
      <FAQ />
      <Contact />
    </main>
  );
}
