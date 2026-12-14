import React from "react";
import { Link } from "react-router-dom";
import "./TravelProfile.css";

function TravelerProfile() {
  return (
    <div className="profile-page">

      <div className="profile-container">

        <div className="profile-header">

          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="Traveler"
          />

          <h1>Rahul Sharma</h1>
          <p>Indore, India</p>

          <span className="profile-status">Travel Enthusiast</span>

        </div>

        <div className="profile-details">

          <div className="profile-section">
            <h2>About Me</h2>
            <p>
              I love exploring new destinations, meeting new people
              and experiencing different cultures. I enjoy adventure
              trips and discovering beautiful places.
            </p>
          </div>

          <div className="profile-section">
            <h2>Travel Preferences</h2>

            <div className="profile-info">
              <p><strong>Preferred Destination:</strong> Manali</p>
              <p><strong>Travel Interest:</strong> Mountain Adventures</p>
              <p><strong>Budget:</strong> ₹10,000 - ₹15,000</p>
              <p><strong>Travel Style:</strong> Adventure</p>
            </div>
          </div>

          <div className="profile-section">
            <h2>Upcoming Trip</h2>
            <p><strong>Destination:</strong> Manali</p>
            <p><strong>Travel Type:</strong> Mountain Adventure</p>
          </div>

        </div>

        <div className="profile-actions">
          <Link to="/find-companion">Back to Companions</Link>
          <button type="button">Connect With Me</button>
        </div>

      </div>

    </div>
  );
}

export default TravelerProfile;