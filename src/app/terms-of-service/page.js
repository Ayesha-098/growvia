import TermsOfService from "@/components/terms-of-service/TermsOfService";
import Hero from "@/components/terms-of-service/Hero";
import FAQ from "@/components/faq/FAQ";
import Contact from "@/components/contact/Contact";

export default function AboutPage() {
  return (
    <>
        <Hero />
        <TermsOfService />
       <FAQ />
       <Contact />
    </>
  );
}
