import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <h1>About Holiday Companion</h1>
        <p>
          Travel Together, Explore Together, Create Memories Together.
        </p>
      </section>

      <section className="about-content">

        <div className="about-description">
          <h2>Who We Are</h2>

          <p>
            Holiday Companion is a travel platform designed to connect
            travellers who love exploring new destinations. We help people
            discover travel partners, plan trips and share unforgettable
            experiences.
          </p>
        </div>

        <div className="about-description">
          <h2>Our Mission</h2>

          <p>
            Our mission is to make travelling more enjoyable, accessible
            and social by connecting people with similar travel interests.
          </p>
        </div>

        <div className="about-description">
          <h2>Our Vision</h2>

          <p>
            We aim to build a trusted travel community where everyone
            can find companions, explore new places and create memories.
          </p>
        </div>

      </section>

      <section className="about-highlight">
        <h2>Why Choose Holiday Companion?</h2>

        <div className="about-features">
          <div>Find Travel Partners</div>
          <div>Discover New Destinations</div>
          <div>Plan Your Trips</div>
          <div>Connect With Travellers</div>
        </div>
      </section>

    </div>
  );
}

export default About;