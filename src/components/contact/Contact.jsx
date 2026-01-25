"use client";

import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="contact-section">
      <div className="contact-container">
        {/* LEFT: Contact Info */}
        <div className="contact-info">
          <h2>Let's Connect</h2>
          <p>
            Have a project in mind or want to chat? Reach out and we’ll get back to you.
          </p>

          <div className="contact-details">
            <div className="contact-item">
              <FaEnvelope />
              <div>
                <span>Email</span>
                <p>growvia.dev@gmail.com</p>
              </div>
            </div>

            <div className="contact-item">
              <FaPhoneAlt />
              <div>
                <span>Phone</span>
                <p>+92 333 4390538</p>
              </div>
            </div>

            <div className="contact-item">
              <FaMapMarkerAlt />
              <div>
                <span>Address</span>
                <p>Lahore, Pakistan</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Form */}
        <div className="contact-form-card">
          <form className="contact-form">
            <div className="form-group">
              <input type="text" required placeholder=" " />
              <label>Your Name</label>
            </div>
            <div className="form-group">
              <input type="email" required placeholder=" " />
              <label>Your Email</label>
            </div>
            <div className="form-group">
              <textarea required placeholder=" " rows="4"></textarea>
              <label>Your Message</label>
            </div>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
