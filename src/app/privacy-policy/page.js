import PrivacyPolicy from "@/components/privacy-policy/PrivacyPolicy";
import Hero from "@/components/privacy-policy/Hero";
import FAQ from "@/components/faq/FAQ";
import Contact from "@/components/contact/Contact";

export default function AboutPage() {
  return (
    <>
        <Hero />
        <PrivacyPolicy />
       <FAQ />
       <Contact />
    </>
  );
}
