"use client";

import { useState } from "react";
import SectionBadge from "../common/SectionBadge";
import { faqs } from "@/data/faqs"; // import the separate dictionary

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        <div className="faq-header">
          <SectionBadge text="FAQ" />
          <h2 className="faq-heading">Frequently Asked Questions</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`faq-item ${openIndex === i ? "open" : ""}`}
              onClick={() => toggleFAQ(i)}
            >
              <div className="faq-question">
                {faq.question}
                <span className="faq-icon">{openIndex === i ? "−" : "+"}</span>
              </div>
              <div className="faq-answer">{faq.answer}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
