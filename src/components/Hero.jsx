import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Explore The World
          <br />
          With Your Travel Companion
        </h1>

        <p>
          Discover new destinations, meet amazing people
          and make unforgettable travel memories.
        </p>

        <button className="hero-btn">
          Find Your Companion
        </button>
      </div>
    </section>
  );
}

export default Hero;