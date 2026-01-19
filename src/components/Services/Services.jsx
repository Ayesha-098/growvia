import ServiceCard from "./ServiceCard";
import SectionBadge from "../common/SectionBadge";

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <div className="services-header-row">
          <div className="services-header">
            <SectionBadge text="Our Expertise" />
            <h2 className="services-heading">What we do</h2>
          </div>

          <div className="services-actions">
            <a href="/services" className="button">
              View all
            </a>
            <a href="/contact" className="button">
              Contact
            </a>
          </div>
        </div>

        <div className="services-grid">
          <ServiceCard
            title="Web Development"
            text="High-performance websites built for scale, speed, and long-term growth."
            points={[
              "Next.js & modern stacks",
              "SEO & performance optimized",
              "Clean, maintainable code",
            ]}
          />

          <ServiceCard
            title="Content Writing"
            text="Words that guide users, remove doubt, and drive action."
            points={[
              "Landing page copy",
              "Brand voice alignment",
              "Psychology-backed messaging",
            ]}
          />

          <ServiceCard
            title="E-commerce"
            text="Creating scalable online stores using Shopify with seamless checkout systems."
            points={[
              "Full store setup",
              "Complete checkout + payment integration",
              "Store made easy",
            ]}
          />
        </div>
      </div>
    </section>
  );
}
