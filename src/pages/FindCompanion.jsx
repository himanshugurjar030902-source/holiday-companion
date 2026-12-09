import React from "react";
import { Link } from "react-router-dom";
import "./FindCompanion.css";

function FindCompanion() {

  const travelers = [
    {
      name: "Rahul Sharma",
      location: "Indore, India",
      destination: "Manali",
      interest: "Mountain Adventures",
      budget: "₹10,000 - ₹15,000",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Priya Verma",
      location: "Delhi, India",
      destination: "Goa",
      interest: "Beach & Nature",
      budget: "₹8,000 - ₹12,000",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Arjun Patel",
      location: "Mumbai, India",
      destination: "Jaipur",
      interest: "Road Trips",
      budget: "₹5,000 - ₹10,000",
      image: "https://randomuser.me/api/portraits/men/75.jpg",
    },
  ];

  return (
    <div className="find-companion-page">

      <div className="companion-header">
        <h1>Find Your Travel Companion</h1>
        <p>
          Meet travellers, share experiences and explore the world together.
        </p>
      </div>

      <div className="companion-filters">

        <input type="text" placeholder="Search destination..." />

        <select defaultValue="">
          <option value="" disabled>Travel Type</option>
          <option>Adventure</option>
          <option>Beach</option>
          <option>Road Trip</option>
          <option>Nature</option>
        </select>

        <button type="button">Search Companions</button>

      </div>

      <div className="companion-container">

        {travelers.map((traveler) => (

          <div className="companion-card" key={traveler.name}>

            <img src={traveler.image} alt={traveler.name} />

            <h3>{traveler.name}</h3>

            <p className="companion-location">
              {traveler.location}
            </p>

            <div className="companion-details">
              <p><strong>Destination:</strong> {traveler.destination}</p>
              <p><strong>Interest:</strong> {traveler.interest}</p>
              <p><strong>Budget:</strong> {traveler.budget}</p>
            </div>

            <div className="companion-card-actions">

              <button
                type="button"
                className="like-profile-btn"
              >
                ♡ Like
              </button>

              <Link
                to="/travel-profile"
                className="view-profile-btn"
              >
                View Profile →
              </Link>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default FindCompanion;