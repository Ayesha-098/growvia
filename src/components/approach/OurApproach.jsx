import SectionBadge from "../common/SectionBadge";

export default function OurApproach() {
  return (
    <section className="approach-section">
      <div className="approach-container">
        <div className="approach-header">
          <SectionBadge text="Approach" />
          <h2 className="approach-heading">Our Approach</h2>
        </div>

        <div className="approach-steps">
          <div className="approach-card">
            <span className="step-number">01</span>
            <h3>Discover & Understand</h3>
            <p>
              Every successful project begins with listening. We take the time
              to understand your institution, goals, audience, and challenges to
              create a solution that truly supports your vision.
            </p>
          </div>

          <div className="approach-card">
            <span className="step-number">02</span>
            <h3>Design with Purpose</h3>
            <p>
              From intuitive user experiences to engaging content, every design
              decision is made to build trust, improve accessibility, and create
              meaningful experiences for students, parents, and educators.
            </p>
          </div>

          <div className="approach-card">
            <span className="step-number">03</span>
            <h3>Develop, Launch and Grow</h3>
            <p>
              We build fast, secure, and scalable digital solutions using modern
              technologies, then continue optimizing performance to help your
              educational organization grow long after launch.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
