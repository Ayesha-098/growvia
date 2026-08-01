"use client";
import StatCard from "./StatCard";
import SectionBadge from "../common/SectionBadge";

export default function AboutPhilosophyStats() {
  return (
    <section className="about-philosophy-stats">
      <div className="container philosophy-stats-grid">
        {/* LEFT — PHILOSOPHY */}
        <div className="philosophy-content">
          <SectionBadge text="Our Philosophy" />
          <h2>
            Design With Learning.
            <br />
            Built For Growth.
          </h2>
          <p>
            Great digital experiences don't happen by chance. Every website,
            platform, and interface we create is designed with purpose, making
            it easier for students to learn, educators to teach, and
            institutions to connect with their communities.
          </p>

          <ul className="philosophy-points">
            <li>Strategy before visuals</li>
            <li>Conversion-focused systems</li>
            <li>Long-term scalability</li>
          </ul>
        </div>

        {/* RIGHT — STATS */}
        <div className="stats-stack">
          <StatCard label="Projects Delivered" value={50} suffix="+" />
          <StatCard label="Avg Conversion Lift" value={3} suffix="×" />
          <StatCard label="Client Retention" value={98} suffix="%" />
        </div>
      </div>
    </section>
  );
}
