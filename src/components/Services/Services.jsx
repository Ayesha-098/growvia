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
          </div>
        </div>

        <div className="services-grid">
          <ServiceCard
            title="Educational Websites"
            text="Professional websites designed to showcase your institution, build trust, and make it easier for students and parents to connect with you."
            points={[
              "School & academy websites",
              "Tutor portfolios",
              "Responsive, mobile-first design",
            ]}
          />

          <ServiceCard
            title="Content & SEO"
            text="Strategic content that improves search visibility, builds authority, and helps educational organizations reach the right audience."
            points={[
              "SEO-focused website copy",
              "Educational blogs & landing pages",
              "Keyword research & optimization",
            ]}
          />

          <ServiceCard
            title="Learning Platforms"
            text="Custom platforms that streamline online education and improve the learning experience for students, teachers, and administrators."
            points={[
              "Learning Management Systems (LMS)",
              "Student & teacher dashboards",
              "Online course platforms",
            ]}
          />
        </div>
      </div>
    </section>
  );
}
