import React from "react";
import "./Subscription.css";

function Subscription() {

  const plans = [
    {
      name: "Free Plan",
      price: "₹0",
      duration: "/month",
      features: [
        "Create Travel Profile",
        "Browse Destinations",
        "Basic Companion Search",
      ],
      button: "Get Started",
    },
    {
      name: "Premium Plan",
      price: "₹299",
      duration: "/month",
      features: [
        "Everything in Free",
        "Unlimited Companion Search",
        "Direct Messaging",
        "Priority Support",
      ],
      button: "Choose Premium",
      popular: true,
    },
    {
      name: "Pro Plan",
      price: "₹599",
      duration: "/month",
      features: [
        "Everything in Premium",
        "Advanced Travel Filters",
        "Exclusive Travel Groups",
        "Premium Support",
      ],
      button: "Choose Pro",
    },
  ];

  return (
    <section className="subscription">

      <h2>Choose Your Subscription Plan</h2>

      <p className="subscription-subtitle">
        Find the perfect plan for your travel experience.
      </p>

      <div className="subscription-container">

        {plans.map((plan) => (

          <div
            className={`plan-card ${plan.popular ? "popular" : ""}`}
            key={plan.name}
          >

            {plan.popular && (
              <span className="popular-badge">Most Popular</span>
            )}

            <h3>{plan.name}</h3>

            <div className="plan-price">
              <strong>{plan.price}</strong>
              <span>{plan.duration}</span>
            </div>

            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>✓ {feature}</li>
              ))}
            </ul>

            <button>{plan.button}</button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Subscription;