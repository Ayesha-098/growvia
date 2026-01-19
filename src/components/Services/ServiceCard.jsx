"use client";

import React from "react";
import Link from "next/link";

export default function ServiceCard({ badge, title, text, points, slug }) {
  return (
      <div className="service-card relative group cursor-pointer overflow-hidden rounded-xl shadow-lg transition-all duration-500">
        {/* Badge */}
        {badge && <span className="service-badge">{badge}</span>}

        {/* Title */}
        <h3 className="service-title">{title}</h3>

        {/* Description */}
        <p className="service-text">{text}</p>

        {/* Points */}
        <ul className="service-points">
          {points.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>

        {/* Glow effect */}
        <div className="service-glow absolute inset-0 rounded-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
      </div>
  );
}
