"use client";

import React from "react";
import ServiceCard from "../Services/ServiceCard";

const servicesData = [
  {
    title: "Web Development",
    text: "High-performance websites built for scale, speed, and long-term growth.",
    points: [
      "Next.js & modern stacks",
      "SEO & performance optimized",
      "Clean, maintainable code",
    ],
  },
  {
    title: "Content Writing",
    text: "Words that guide users, remove doubt, and drive action.",
    points: [
      "Landing page copy",
      "Brand voice alignment",
      "Psychology-backed messaging",
    ],
  },
  {
    title: "E-commerce",
    text: "Creating scalable online stores using Shopify with seamless checkout and cart systems.",
    points: [
      "Full store setup",
      "Complete checkout + payment integration",
      "Store made easy",
    ],
  },
  {
    title: "SEO based Content",
    text: "Writing content that ranks and drives organic traffic with desired keywords.",
    points: [
      "Keyword research",
      "Analytics & optimization",
      "Conversion-focused UX",
    ],
  },
  {
    title: "Branding & Identity",
    text: "Helping you craft a strong brand identity with logos, color schemes, and visual language that resonates with your audience.",
    points: [
      "Logos and color schemes",
      "Visual language",
      "Brand strategy",
    ],
  },
];

const Services = () => {
  return (
    <section className="services-section">
      <div className="services-grid">
        {servicesData.map((service) => (
          <ServiceCard
            key={service.slug}
            title={service.title}
            text={service.text}
            points={service.points}
          />
        ))}
      </div>
    </section>
  );
};

export default Services;
