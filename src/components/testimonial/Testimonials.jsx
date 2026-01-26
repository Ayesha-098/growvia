"use client";

import { useEffect, useState } from "react";
import { testimonials } from "@/data/testimonials";
import SectionBadge from "../common/SectionBadge";

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l2.9 6.6 7.1.6-5.3 4.6 1.6 7-6.3-3.7-6.3 3.7 1.6-7L2 9.2l7.1-.6L12 2z" />
  </svg>
);

export default function Testimonial() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(3);

  const total = testimonials.length;

  // Responsive slides
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setVisible(1);
      else if (window.innerWidth < 1024) setVisible(2);
      else setVisible(3);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto-slide for scroll-snap
  useEffect(() => {
    const carousel = document.getElementById("testimonial-carousel");

    const interval = setInterval(() => {
      const steps = Math.max(total - visible + 1, 1); // calculate steps here
      setIndex((prev) => {
        const nextIndex = (prev + 1) % steps;
        if (carousel) {
          carousel.scrollTo({
            left: (carousel.scrollWidth / total) * nextIndex,
            behavior: "smooth",
          });
        }
        return nextIndex;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [total, visible]); // only stable values

  const steps = Math.max(total - visible + 1, 1); // for rendering dots

  return (
    <section className="testimonial-section">
      <div className="testimonial-container">
        <div className="testimonial-header">
          <SectionBadge text="Testimonials" />
          <h2 className="testimonial-heading">What Clients Say About Us</h2>
        </div>

        <div
          id="testimonial-carousel"
          className="testimonial-carousel"
          style={{
            display: "flex",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            scrollBehavior: "smooth",
            gap: "1rem",
            paddingBottom: "1rem",
          }}
        >
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="testimonial-slide"
              style={{
                flex: `0 0 ${100 / visible}%`,
                scrollSnapAlign: "start",
              }}
            >
              <div className="testimonial-card" style={{ padding: "1rem" }}>
                <div className="testimonial-quote">“</div>
                <div className="testimonial-stars">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
                <p className="testimonial-message">{t.message}</p>
                <div className="testimonial-footer">
                  <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className="testimonial-dots"
          style={{ textAlign: "center", marginTop: "1rem" }}
        >
          {Array.from({ length: steps }).map((_, i) => (
            <button
              key={i}
              className={`dot ${i === index ? "active" : ""}`}
              onClick={() => setIndex(i)}
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                margin: "0 4px",
                background: i === index ? "#111" : "#ccc",
                border: "none",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
