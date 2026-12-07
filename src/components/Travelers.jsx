import React from "react";
import "./Travelers.css";

function Travelers() {

  const travelers = [
    {
      name: "Rahul Sharma",
      location: "Indore, India",
      interest: "Mountain Adventures",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Priya Verma",
      location: "Delhi, India",
      interest: "Beach & Nature",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Arjun Patel",
      location: "Mumbai, India",
      interest: "Road Trips",
      image: "https://randomuser.me/api/portraits/men/75.jpg",
    },
  ];

  return (
    <section className="travelers">

      <h2>Meet Travel Companions</h2>

      <p className="travelers-subtitle">
        Connect with travellers and discover your next travel partner.
      </p>

      <div className="travelers-container">

        {travelers.map((traveler) => (

          <div className="traveler-card" key={traveler.name}>

            <img
              src={traveler.image}
              alt={traveler.name}
            />

            <h3>{traveler.name}</h3>

            <p>{traveler.location}</p>

            <span>{traveler.interest}</span>

            <button>View Profile</button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Travelers;