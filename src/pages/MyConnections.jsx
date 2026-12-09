import React from "react";
import { Link } from "react-router-dom";
import "./MyConnections.css";

function MyConnections() {

  const connections = [
    {
      id: 1,
      name: "Rahul Sharma",
      location: "Indore, India",
      interest: "Mountain Adventures",
      destination: "Manali",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 2,
      name: "Priya Verma",
      location: "Delhi, India",
      interest: "Beach & Nature",
      destination: "Goa",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 3,
      name: "Arjun Patel",
      location: "Mumbai, India",
      interest: "Road Trips",
      destination: "Jaipur",
      image: "https://randomuser.me/api/portraits/men/75.jpg",
    },
  ];

  const requests = [
    {
      id: 1,
      name: "Aman Verma",
      location: "Bhopal, India",
      interest: "Adventure Travel",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
      id: 2,
      name: "Sneha Gupta",
      location: "Pune, India",
      interest: "Nature & Photography",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
    },
  ];

  return (
    <div className="connections-page">

      {/* Header */}
      <div className="connections-header">
        <div>
          <h1>My Connections</h1>
          <p>Manage your travel companions and connection requests.</p>
        </div>

        <Link to="/find-companion" className="find-traveler-btn">
          + Find Travellers
        </Link>
      </div>

      {/* Statistics */}
      <div className="connections-stats">

        <div className="connection-stat-card">
          <h3>Total Connections</h3>
          <h2>12</h2>
        </div>

        <div className="connection-stat-card">
          <h3>Pending Requests</h3>
          <h2>02</h2>
        </div>

        <div className="connection-stat-card">
          <h3>Travel Interests</h3>
          <h2>08</h2>
        </div>

      </div>

      {/* Search */}
      <div className="connections-search">
        <input
          type="text"
          placeholder="Search by traveller name..."
        />
        <button type="button">Search</button>
      </div>

      {/* Connection Requests */}
      <section className="connection-section">

        <h2>Pending Requests</h2>

        <div className="requests-container">

          {requests.map((request) => (

            <div className="request-card" key={request.id}>

              <img src={request.image} alt={request.name} />

              <div className="request-info">
                <h3>{request.name}</h3>
                <p>{request.location}</p>
                <span>{request.interest}</span>
              </div>

              <div className="request-actions">
                <button className="accept-btn" type="button">
                  Accept
                </button>

                <button className="reject-btn" type="button">
                  Reject
                </button>
              </div>

            </div>

          ))}

        </div>

      </section>

      {/* My Connections */}
      <section className="connection-section">

        <h2>Connected Travellers</h2>

        <div className="connections-container">

          {connections.map((person) => (

            <div className="connection-card" key={person.id}>

              <img src={person.image} alt={person.name} />

              <h3>{person.name}</h3>

              <p>{person.location}</p>

              <div className="connection-details">
                <p><strong>Destination:</strong> {person.destination}</p>
                <p><strong>Interest:</strong> {person.interest}</p>
              </div>

              <div className="connection-actions">

                <Link to="/travel-profile">
                  View Profile
                </Link>

                <button type="button">
                  Remove
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default MyConnections;