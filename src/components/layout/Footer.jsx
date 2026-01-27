"use client";

import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { SiUpwork } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="footer-section">
      {/* TOP GRID */}
      <div className="footer-top">
        {/* LEFT: Brand */}
        <div className="footer-brand">
          <h2 className="footer-logo"><a href="/">Growvia</a></h2>
          <p className="footer-tagline">
            Crafting websites that convert and inspire. We help businesses grow online with clean design and powerful content.
          </p>
        </div>

        {/* CENTER: Links */}
        <div className="footer-links-group">
          <div className="footer-links">
            <h3>Company</h3>
            <ul>
              <li><a href="/about">About</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/portfolio">Portfolio</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>Policies</h3>
            <ul>
              <li><a href="/privacy-policy">Privacy Policy</a></li>
              <li><a href="/terms-of-service">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        {/* RIGHT: Newsletter */}
        <div className="footer-newsletter">
          <h3>Message Us</h3>
          <p>+92 333 4390538</p>
          <p>growvia.dev@gmail.com</p>

          <div className="footer-social">
            <a href="https://www.facebook.com/profile.php?id=61586816594653" rel="noopener noreferrer" target="__blank"><FaFacebookF /></a>
            <a href="#" rel="noopener noreferrer" target="__blank"><SiUpwork /></a>
            <a href="https://www.linkedin.com/company/growvia-dev/" rel="noopener noreferrer" target="__blank"><FaLinkedinIn /></a>
            <a href="https://www.instagram.com/growvia.dev/" rel="noopener noreferrer" target="__blank"><FaInstagram /></a>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} Growvia. All rights reserved.
      </div>
    </footer>
  );
}
