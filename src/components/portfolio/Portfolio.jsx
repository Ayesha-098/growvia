// pages/Portfolio.jsx
import React from "react";
import PortfolioCard from "./PortfolioCard";

const projects = [
  {
    title: "Blog Post System",
    description: "A full-featured blog post system with user authentication, CRUD operations, and responsive design.",
    tech: "Django, CSS",
    liveLink: "https://github.com/Ayesha-098/blog",
    image: "/assets/portfolio-04.png",
  },
  {
    title: "Velura",
    description: "A multi-page business website demonstrating professional layouts and responsive design.",
    tech: "Django, CSS",
    liveLink: "https://github.com/Ayesha-098/Velura",
    image: "/assets/portfolio-03.png",
  },
  {
    title: "Outclass Lawyers",
    description: "Professional services website built for a law firm. Multi-section layout with service details and contact form.",
    tech: "HTML, CSS, JS",
    liveLink: "https://outclasslawyer.com/",
    image: "/assets/portfolio-02.png",
  },
  {
    title: "International Trading",
    description: "Business website for trading services with multiple sections and responsive layout.",
    tech: "Next.js, Tailwind, Bootstrap",
    liveLink: "https://www.international-trading.org/",
    image: "/assets/portfolio-01.png",
  },
];

const Portfolio = () => {
  return (
    <section className="portfolio-section">
      <div className="portfolio-container">
        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <PortfolioCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
