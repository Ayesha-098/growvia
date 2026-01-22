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
            Design With Purpose.<br />
            Build For Growth.
          </h2>
          <p>
            We don’t believe in decoration disguised as design.
            Every layout, line of copy, and interaction exists to move
            the business forward.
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
