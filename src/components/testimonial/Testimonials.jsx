"use client";

import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/data/testimonials";
import SectionBadge from "../common/SectionBadge";

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l2.9 6.6 7.1.6-5.3 4.6 1.6 7-6.3-3.7-6.3 3.7 1.6-7L2 9.2l7.1-.6L12 2z" />
  </svg>
);

export default function Testimonial() {
  const visible = 3;
  const total = testimonials.length;

  const [index, setIndex] = useState(0);
  const trackRef = useRef(null);

  const extendedTestimonials = [
    ...testimonials,
    ...testimonials.slice(0, visible),
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (index === total) {
      setTimeout(() => {
        if (trackRef.current) {
          trackRef.current.style.transition = "none";
          setIndex(0);
          trackRef.current.offsetHeight;
          trackRef.current.style.transition =
            "transform 0.7s ease-in-out";
        }
      }, 700);
    }
  }, [index, total]);

  return (
    <section className="testimonial-section">
      <div className="testimonial-container">
        <div className="testimonial-header">
          <SectionBadge text="Testimonials" />
          <h2 className="testimonial-heading">
            What Clients Say About Us
          </h2>
        </div>

        <div className="testimonial-carousel">
          <div
            ref={trackRef}
            className="testimonial-track"
            style={{
              transform: `translateX(-${index * (100 / visible)}%)`,
            }}
          >
            {extendedTestimonials.map((t, i) => (
              <div className="testimonial-slide" key={i}>
                <div className="testimonial-card">
                  <div className="testimonial-quote">“</div>

                  <div className="testimonial-stars">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} />
                    ))}
                  </div>

                  <p className="testimonial-message">{t.message}</p>

                  <div className="testimonial-footer">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="testimonial-avatar"
                    />
                    <div>
                      <div className="testimonial-name">{t.name}</div>
                      <div className="testimonial-role">{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonial-dots">
          {Array(total)
            .fill(0)
            .map((_, i) => (
              <button
                key={i}
                className={`dot ${i === index % total ? "active" : ""}`}
                onClick={() => setIndex(i)}
              />
            ))}
        </div>
      </div>
    </section>
  );
}
