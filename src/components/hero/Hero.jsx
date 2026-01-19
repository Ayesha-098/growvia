import Button from "@/components/button/Button";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-wrapper">
        {/* Left Content */}
        <div className="hero-content">
          <h1 className="hero-title">
            We build <span className="highlight">websites</span> and write{" "}
            <span className="highlight">content</span> that{" "}
            <span className="highlight">converts</span>
          </h1>

          <p className="hero-subtitle">
            Full-stack development paired with conversion-focused copywriting,
            delivered together so your site doesn’t just look good but also perform
          </p>

          <div className="hero-cta">
            <Button><a href="/services">Get Started</a></Button>
          </div>
        </div>

        {/* Right Image */}
        <div className="hero-image-wrapper">
          <img
            src="/assets/hero.png"
            alt="Hero Illustration"
            className="hero-image"
          />
        </div>
      </div>
    </section>

  );
}
