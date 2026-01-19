import SectionBadge from "../common/SectionBadge";

export default function OurApproach() {
  return (
    <section className="approach-section">
      <div className="approach-container">
        <div className="approach-header">
          <SectionBadge text="Approach" />
          <h2 className="approach-heading">
            Our Approach
          </h2>
        </div>

        <div className="approach-steps">
          <div className="approach-card">
            <span className="step-number">01</span>
            <h3>Understand & Define</h3>
            <p>
              We start by understanding your goals, users, and market.
              No assumptions. No guesswork.
            </p>
          </div>

          <div className="approach-card">
            <span className="step-number">02</span>
            <h3>Design for Conversion</h3>
            <p>
              Structure, messaging, and UX are crafted to guide users
              toward action, not just admiration.
            </p>
          </div>

          <div className="approach-card">
            <span className="step-number">03</span>
            <h3>Build & Optimize</h3>
            <p>
              We develop fast, scalable systems and continuously refine
              them based on real performance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
