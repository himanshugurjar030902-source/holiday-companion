import React from "react";
import "./Features.css";

function Features() {
  return (
    <section className="features">
      <h2>Why Choose Holiday Companion?</h2>

      <p className="features-subtitle">
        Everything you need to make your travel experience memorable.
      </p>

      <div className="features-container">

        <div className="feature-card">
          <h3>Explore Destinations</h3>
          <p>
            Discover amazing destinations and explore new places.
          </p>
        </div>

        <div className="feature-card">
          <h3>Find Travel Companions</h3>
          <p>
            Connect with people who share your passion for travelling.
          </p>
        </div>

        <div className="feature-card">
          <h3>Plan Your Journey</h3>
          <p>
            Plan your trips and create unforgettable memories.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Features;