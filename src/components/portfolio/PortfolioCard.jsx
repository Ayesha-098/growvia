// components/PortfolioCard.jsx
import React from "react";

const PortfolioCard = ({ title, description, tech, liveLink, codeLink, image }) => {
  return (
    <div className="portfolio-card">
      <img src={image} alt={title} className="portfolio-image" />
      <div className="portfolio-content">
        <h3 className="portfolio-title">{title}</h3>
        <p className="portfolio-description">{description}</p>
        <p className="portfolio-tech"><strong>Tech:</strong> {tech}</p>
        <div className="portfolio-links">
          {liveLink && (
            <a href={liveLink} target="_blank" rel="noopener noreferrer" className="portfolio-link">
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default PortfolioCard;
