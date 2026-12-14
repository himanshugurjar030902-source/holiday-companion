import React, { useState } from "react";
import "./FAQ.css";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const questions = [
    {
      question: "What is Holiday Companion?",
      answer:
        "Holiday Companion is a travel platform where users can plan trips, discover destinations, and connect with people who share similar travel interests.",
    },
    {
      question: "How can I create a trip?",
      answer:
        "Register or log in to your account, open the Create a Trip page, enter your destination, travel dates, budget, and other details, then submit your trip.",
    },
    {
      question: "How can I find travel companions?",
      answer:
        "Visit the Find Companion page to explore travellers, check their profiles, and discover people with similar travel plans.",
    },
    {
      question: "How do I connect with another traveller?",
      answer:
        "Open a traveller's profile and send a connection request. You can manage your requests from the My Connections section.",
    },
    {
      question: "Is Holiday Companion free?",
      answer:
        "Users can explore the Free Plan. Premium and Pro subscription plans may offer additional features.",
    },
    {
      question: "How can I manage my trips?",
      answer:
        "Visit My Trips from your Dashboard to view your upcoming and completed trips.",
    },
    {
      question: "Can I update my travel profile?",
      answer:
        "Yes. Open My Profile from your Dashboard to view and manage your travel profile.",
    },
    {
      question: "How can I contact customer support?",
      answer:
        "Visit the Contact or Support page and submit your query using the contact form.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-page">
      <div className="faq-header">
        <h1>Frequently Asked Questions</h1>
        <p>
          Find answers to common questions about Holiday Companion.
        </p>
      </div>

      <div className="faq-container">
        {questions.map((item, index) => (
          <div className="faq-item" key={index}>
            <button
              className="faq-question"
              onClick={() => toggleFAQ(index)}
              aria-expanded={activeIndex === index}
            >
              <span>{item.question}</span>
              <span className="faq-icon">
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>

            {activeIndex === index && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default FAQ;