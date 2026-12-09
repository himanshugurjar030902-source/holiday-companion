import React from "react";
import { Link } from "react-router-dom";
import "./SafetyGuidelines.css";

function SafetyGuidelines() {
  const guidelines = [
    {
      icon: "👤",
      title: "1. Verify Your Travel Companions",
      description:
        "Review traveller profiles carefully before accepting connection requests. Check their travel history, profile details, and shared interests. Remember that profile information is not a guarantee of identity.",
    },
    {
      icon: "🔒",
      title: "2. Protect Your Personal Information",
      description:
        "Avoid sharing sensitive information such as passwords, banking details, OTPs, home addresses, or identity documents with other travellers.",
    },
    {
      icon: "🤝",
      title: "3. Meet in Public Places",
      description:
        "If you decide to meet another traveller, choose a busy public location. Avoid isolated places, especially during your first meeting.",
    },
    {
      icon: "📍",
      title: "4. Share Your Travel Plans",
      description:
        "Inform trusted friends or family members about your destination, accommodation, travel schedule, and companion details.",
    },
    {
      icon: "💳",
      title: "5. Avoid Payment Scams",
      description:
        "Never transfer money to unknown travellers without proper verification. Be cautious of unusual payment requests, suspicious links, and offers that seem too good to be true.",
    },
    {
      icon: "🚨",
      title: "6. Keep Emergency Contacts Ready",
      description:
        "Save local emergency numbers and important contacts before travelling. Keep your phone charged and maintain access to essential documents.",
    },
    {
      icon: "⚠️",
      title: "7. Report Suspicious Users",
      description:
        "If someone behaves inappropriately, sends suspicious messages, or makes you uncomfortable, stop interacting and report the account to our support team.",
    },
  ];

  return (
    <div className="safety-page">

      <div className="safety-header">
        <span className="safety-badge">Travel Smart • Travel Safe</span>
        <h1>Your Safety Comes First</h1>
        <p>
          Explore the world, meet new people, and enjoy your journey
          while following these important safety guidelines.
        </p>
      </div>

      <div className="safety-alert">
        <span>⚠️</span>
        <div>
          <h3>Important Safety Reminder</h3>
          <p>
            Holiday Companion helps travellers connect, but cannot
            guarantee the identity or behaviour of other users.
            Always use your own judgement and put your personal safety first.
          </p>
        </div>
      </div>

      <div className="safety-guidelines-container">
        {guidelines.map((item, index) => (
          <div className="safety-card" key={index}>
            <div className="safety-icon">{item.icon}</div>
            <div>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="safety-emergency">
        <h2>Need Help?</h2>
        <p>
          If you experience suspicious behaviour on our platform,
          contact our support team.
        </p>
        <Link to="/contact" className="safety-contact-btn">
          Contact Support
        </Link>
      </div>

    </div>
  );
}

export default SafetyGuidelines;