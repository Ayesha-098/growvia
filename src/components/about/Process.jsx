import SectionBadge from "../common/SectionBadge";

export default function Process() {
  return (
    <section className="about-process-section">
      <div className="about-process-container">

        <div className="about-process-header">
            <SectionBadge text="How we Work" />
          <h2 className="process-heading">
            A simple process.<br />Built for serious results.
          </h2>
          <p className="process-subheading">
            No chaos. No guesswork. Just a clear system that turns ideas into
            high-performing products.
          </p>
        </div>

        <div className="process-timeline">

          <div className="process-step">
            <div className="process-index">01</div>
            <h3>Discover</h3>
            <p>
              We study your business, your users, and your goals before writing a
              single line of code.
            </p>
          </div>

          <div className="process-step">
            <div className="process-index">02</div>
            <h3>Design</h3>
            <p>
              Interfaces are shaped around clarity, hierarchy, and conversion.
              Beauty comes last.
            </p>
          </div>

          <div className="process-step">
            <div className="process-index">03</div>
            <h3>Build</h3>
            <p>
              We engineer scalable systems that stay fast, clean, and easy to
              maintain.
            </p>
          </div>

          <div className="process-step">
            <div className="process-index">04</div>
            <h3>Refine</h3>
            <p>
              We test, polish, and optimize until performance is not optional.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
