import React from "react";
import PortfolioCard from "./PortfolioCard";
import portfolioProjects from "../../data/portfolio";

const Portfolio = () => {
  return (
    <section className="portfolio-section">
      <div className="portfolio-container">
        <div className="portfolio-grid">
          {portfolioProjects.map((project, index) => (
            <PortfolioCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;