import React from "react";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Destinations from "../components/Destinations";
import HowItWorks from "../components/HowItWorks";
import Travelers from "../components/Travelers";
import Travel3D from "../components/Travel3D";
import Subscription from "../components/Subscription";

import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <Hero />

      <Travel3D />

      {/* Features Section */}
      <Features />

      {/* Destinations Section */}
      <Destinations />

      {/* How It Works Section */}
      <HowItWorks />

      {/* Travelers Section */}
      <Travelers />

      {/* Subscription Section */}
      <Subscription />

    </div>
  );
}

export default Home;