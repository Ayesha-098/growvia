import Button from "@/components/button/Button";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-wrapper">
        {/* Left Content */}
        <div className="hero-content">
          <h1 className="hero-title">
            Building <span className="highlight">Digital Experiences</span> That
            Transform <span className="highlight">Education</span>
          </h1>

          <p className="hero-subtitle">
            We design and develop high-performing websites and learning
            platforms for schools, academies, tutors, and EdTech businesses to
            grow their online presence.
          </p>

          <div className="hero-cta">
            <Button>
              <a href="/services">Contact Us</a>
            </Button>
            <a href="/portfolio" className="hero-cta-secondary">
              View Our Work →
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="hero-image-wrapper">
          <img
            src="/assets/hero5.png"
            alt="Hero Illustration"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
}
