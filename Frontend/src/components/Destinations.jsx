import React from "react";
import "./Destinations.css";

function Destinations() {
  const destinations = [
    {
      name: "Manali",
      description: "Explore beautiful mountains and peaceful valleys.",
      image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23",
    },
    {
      name: "Goa",
      description: "Enjoy beaches, sunsets and unforgettable experiences.",
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2",
    },
    {
      name: "Jaipur",
      description: "Discover royal palaces and rich Indian culture.",
      image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a",
    },
  ];

  return (
    <section className="destinations">
      <h2>Popular Destinations</h2>

      <p className="destinations-subtitle">
        Explore amazing places for your next adventure.
      </p>

      <div className="destinations-container">
        {destinations.map((destination, index) => (
          <div className="destination-card" key={index}>
            <img src={destination.image} alt={destination.name} />

            <div className="destination-info">
              <h3>{destination.name}</h3>
              <p>{destination.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Destinations;