"use client";

import React from "react";
import ServiceCard from "../Services/ServiceCard";

const servicesData = [
  {
    title: "Educational Websites",
    text: "Professional websites designed to showcase your institution, build trust, and make it easier for students and parents to connect with you.",
    points: [
      "School & academy websites",
      "Tutor portfolios",
      "Responsive, mobile-first design",
    ],
  },
  {
    title: "Learning Platforms",
    text: "Custom platforms that streamline online education and improve the learning experience for students, teachers, and administrators.",
    points: [
      "Learning Management Systems (LMS)",
      "Student & teacher dashboards",
      "Online course platforms",
    ],
  },
  {
    title: "Content & SEO",
    text: "Strategic content that improves search visibility, builds authority, and helps educational organizations reach the right audience.",
    points: [
      "SEO-focused website copy",
      "Educational blogs & landing pages",
      "Keyword research & optimization",
    ],
  },
  {
    title: "UI/UX Design",
    text: "Thoughtfully designed user experiences that are intuitive, accessible, and built around the needs of educators and learners.",
    points: [
      "User research & wireframes",
      "Interactive prototypes",
      "Responsive interface design",
    ],
  },
  {
    title: "Branding & Identity",
    text: "Create a memorable educational brand with a consistent visual identity that inspires confidence and recognition.",
    points: [
      "Logo & visual identity",
      "Brand guidelines & color systems",
      "Typography & design assets",
    ],
  },
  {
    title: "Website Care & Growth",
    text: "Your website shouldn't stop evolving after launch. We provide ongoing improvements to keep your digital presence fast, secure, and effective.",
    points: [
      "Website maintenance & updates",
      "Performance optimization",
      "Technical support & improvements",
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
