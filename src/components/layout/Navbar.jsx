"use client";

import { useState } from "react";
import "@/app/styles/style.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container">
        <span className="logo">
          <a href="/">
            <img src="/assets/logo.png" alt="Growvia Logo" className="logo-img" />
          </a>
        </span>

        <ul className={`nav-links ${open ? "open" : ""}`}>
          <li>
            <a href="/" onClick={() => setOpen(false)}>
              Home
            </a>
          </li>
          <li>
            <a href="/about" onClick={() => setOpen(false)}>
              About
            </a>
          </li>
          <li>
            <a href="/services" onClick={() => setOpen(false)}>
              Services
            </a>
          </li>
          <li>
            <a href="/contact" onClick={() => setOpen(false)}>
              Contact
            </a>
          </li>
          <li>
            <a href="/portfolio" onClick={() => setOpen(false)}>
              Portfolio
            </a>
          </li>
        </ul>

        <a href="/contact" className="btn-contact desktop-only">
          Get Started
        </a>

        {/* Hamburger */}
        <button
          className={`hamburger ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
