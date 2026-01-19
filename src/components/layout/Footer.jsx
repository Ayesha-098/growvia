"use client";

import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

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
              <li><a href="#careers">Contact</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>Services</h3>
            <ul>
              <li><a href="/web">Web Development</a></li>
              <li><a href="/content">Content writing</a></li>
              <li><a href="/design">Brand Design</a></li>
            </ul>
          </div>
        </div>

        {/* RIGHT: Newsletter */}
        <div className="footer-newsletter">
          <h3>Message Us</h3>
          <p>+92 XXX XXXXXXX</p>
          <p>example@gmail.com</p>

          <div className="footer-social">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaInstagram /></a>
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
