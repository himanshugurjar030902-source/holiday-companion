import React from "react";
import { Link } from "react-router-dom";
import "./MyTrips.css";

function MyTrips() {

  const trips = [
    {
      id: 1,
      destination: "Manali, Himachal Pradesh",
      date: "20 Dec - 25 Dec 2026",
      budget: "₹15,000",
      travelers: 3,
      status: "Upcoming",
      image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23",
    },
    {
      id: 2,
      destination: "Goa, India",
      date: "10 Jan - 15 Jan 2027",
      budget: "₹12,000",
      travelers: 2,
      status: "Upcoming",
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2",
    },
    {
      id: 3,
      destination: "Jaipur, Rajasthan",
      date: "10 Nov - 14 Nov 2026",
      budget: "₹8,000",
      travelers: 4,
      status: "Completed",
      image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a",
    },
  ];

  return (
    <div className="my-trips-page">

      {/* Header */}
      <div className="my-trips-header">
        <div>
          <h1>My Travel Trips</h1>
          <p>Manage your journeys and explore your travel memories.</p>
        </div>

        <Link to="/create-trip" className="create-trip-btn">
          + Create New Trip
        </Link>
      </div>

      {/* Statistics */}
      <div className="trip-statistics">

        <div className="trip-stat-card">
          <h3>Total Trips</h3>
          <h2>03</h2>
        </div>

        <div className="trip-stat-card">
          <h3>Upcoming Trips</h3>
          <h2>02</h2>
        </div>

        <div className="trip-stat-card">
          <h3>Completed Trips</h3>
          <h2>01</h2>
        </div>

      </div>

      {/* Trip Cards */}
      <div className="my-trips-section">
        <h2>All My Trips</h2>

        <div className="my-trips-container">

          {trips.map((trip) => (

            <div className="my-trip-card" key={trip.id}>

              <img
                src={trip.image}
                alt={trip.destination}
                className="my-trip-image"
              />

              <div className="my-trip-details">

                <div className="trip-card-heading">
                  <h3>{trip.destination}</h3>

                  <span className={`trip-status ${trip.status.toLowerCase()}`}>
                    {trip.status}
                  </span>
                </div>

                <p>📅 {trip.date}</p>
                <p>💰 Budget: {trip.budget}</p>
                <p>👥 Travellers: {trip.travelers}</p>

                <div className="my-trip-actions">
                  <button type="button">View Details</button>
                  <button type="button">Edit Trip</button>
                </div>

              </div>

            </div>

          ))}

        </div>
      </div>

    </div>
  );
}

export default MyTrips;