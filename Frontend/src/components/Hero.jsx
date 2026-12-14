import React from "react";
import { Link } from "react-router-dom";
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

        <Link to="/find-companion" className="hero-btn">
          Find Your Companion
        </Link>
      </div>
    </section>
  );
}

export default Hero;