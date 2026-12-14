import React from "react";
import "./HowItWorks.css";

function HowItWorks() {
  return (
    <section className="how-it-works">

      <h2>How Holiday Companion Works</h2>

      <p className="how-subtitle">
        Your journey to amazing travel experiences starts here.
      </p>

      <div className="steps-container">

        <div className="step-card">
          <div className="step-number">01</div>
          <h3>Create Your Profile</h3>
          <p>
            Sign up and create your profile to share
            your travel interests and preferences.
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">02</div>
          <h3>Find Your Companion</h3>
          <p>
            Discover and connect with travellers
            who share your interests.
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">03</div>
          <h3>Start Your Journey</h3>
          <p>
            Plan your trip together and create
            unforgettable travel memories.
          </p>
        </div>

      </div>

    </section>
  );
}

export default HowItWorks;