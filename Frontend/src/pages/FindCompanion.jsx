import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./FindCompanion.css";

function FindCompanion() {
  const [filters, setFilters] = useState({
    destination: "",
    travelType: "",
    budget: "",
    gender: "",
    ageGroup: "",
    duration: "",
  });

  const [appliedFilters, setAppliedFilters] = useState({
    destination: "",
    travelType: "",
    budget: "",
    gender: "",
    ageGroup: "",
    duration: "",
  });

  const [sortBy, setSortBy] = useState("default");

  const travelers = [
    {
      id: 1,
      name: "Rahul Sharma",
      location: "Indore, India",
      destination: "Manali",
      interest: "Mountain Adventures",
      travelType: "Adventure",
      budget: 12000,
      gender: "Male",
      age: 24,
      duration: "4-7 days",
      budgetText: "₹10,000 - ₹15,000",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 2,
      name: "Priya Verma",
      location: "Delhi, India",
      destination: "Goa",
      interest: "Beach & Nature",
      travelType: "Beach",
      budget: 10000,
      gender: "Female",
      age: 23,
      duration: "1-3 days",
      budgetText: "₹8,000 - ₹12,000",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 3,
      name: "Arjun Patel",
      location: "Mumbai, India",
      destination: "Jaipur",
      interest: "Road Trips",
      travelType: "Road Trip",
      budget: 7000,
      gender: "Male",
      age: 27,
      duration: "4-7 days",
      budgetText: "₹5,000 - ₹10,000",
      image: "https://randomuser.me/api/portraits/men/75.jpg",
    },
    {
      id: 4,
      name: "Sneha Gupta",
      location: "Bhopal, India",
      destination: "Kerala",
      interest: "Nature & Wildlife",
      travelType: "Nature",
      budget: 15000,
      gender: "Female",
      age: 25,
      duration: "7+ days",
      budgetText: "₹12,000 - ₹18,000",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      id: 5,
      name: "Aman Verma",
      location: "Pune, India",
      destination: "Rishikesh",
      interest: "Adventure Sports",
      travelType: "Adventure",
      budget: 9000,
      gender: "Male",
      age: 22,
      duration: "1-3 days",
      budgetText: "₹7,000 - ₹12,000",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
      id: 6,
      name: "Neha Singh",
      location: "Indore, India",
      destination: "Goa",
      interest: "Beach & Relaxation",
      travelType: "Beach",
      budget: 11000,
      gender: "Female",
      age: 29,
      duration: "4-7 days",
      budgetText: "₹9,000 - ₹14,000",
      image: "https://randomuser.me/api/portraits/women/22.jpg",
    },
    {
      id: 7,
      name: "Karan Mehta",
      location: "Ahmedabad, India",
      destination: "Ladakh",
      interest: "Bike Road Trips",
      travelType: "Road Trip",
      budget: 18000,
      gender: "Male",
      age: 31,
      duration: "7+ days",
      budgetText: "₹15,000 - ₹20,000",
      image: "https://randomuser.me/api/portraits/men/52.jpg",
    },
    {
      id: 8,
      name: "Anjali Jain",
      location: "Jaipur, India",
      destination: "Shimla",
      interest: "Nature & Mountains",
      travelType: "Nature",
      budget: 10000,
      gender: "Female",
      age: 26,
      duration: "4-7 days",
      budgetText: "₹8,000 - ₹13,000",
      image: "https://randomuser.me/api/portraits/women/33.jpg",
    },
  ];

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setAppliedFilters(filters);
  };

  const clearFilters = () => {
    const emptyFilters = {
      destination: "",
      travelType: "",
      budget: "",
      gender: "",
      ageGroup: "",
      duration: "",
    };

    setFilters(emptyFilters);
    setAppliedFilters(emptyFilters);
    setSortBy("default");
  };

  const filteredTravelers = travelers
    .filter((traveler) => {
      const destinationMatch = traveler.destination
        .toLowerCase()
        .includes(appliedFilters.destination.trim().toLowerCase());

      const typeMatch =
        !appliedFilters.travelType ||
        traveler.travelType === appliedFilters.travelType;

      const budgetMatch = (() => {
        if (!appliedFilters.budget) return true;
        if (appliedFilters.budget === "under10000") return traveler.budget < 10000;
        if (appliedFilters.budget === "10000-20000")
          return traveler.budget >= 10000 && traveler.budget <= 20000;
        if (appliedFilters.budget === "above20000") return traveler.budget > 20000;
        return true;
      })();

      const genderMatch =
        !appliedFilters.gender ||
        traveler.gender === appliedFilters.gender;

      const ageMatch = (() => {
        if (!appliedFilters.ageGroup) return true;
        if (appliedFilters.ageGroup === "18-25")
          return traveler.age >= 18 && traveler.age <= 25;
        if (appliedFilters.ageGroup === "26-35")
          return traveler.age >= 26 && traveler.age <= 35;
        if (appliedFilters.ageGroup === "36-45")
          return traveler.age >= 36 && traveler.age <= 45;
        return true;
      })();

      const durationMatch =
        !appliedFilters.duration ||
        traveler.duration === appliedFilters.duration;

      return (
        destinationMatch &&
        typeMatch &&
        budgetMatch &&
        genderMatch &&
        ageMatch &&
        durationMatch
      );
    })
    .sort((a, b) => {
      if (sortBy === "budgetLow") return a.budget - b.budget;
      if (sortBy === "budgetHigh") return b.budget - a.budget;
      return 0;
    });

  return (
    <div className="find-companion-page">

      <div className="companion-header">
        <h1>Find Your Travel Companion</h1>
        <p>
          Meet travellers, share experiences and explore the world together.
        </p>
      </div>

      {/* Advanced Filters */}

      <form className="companion-filters" onSubmit={handleSearch}>

        <input
          type="text"
          name="destination"
          placeholder="Search destination..."
          value={filters.destination}
          onChange={handleChange}
        />

        <select name="travelType" value={filters.travelType} onChange={handleChange}>
          <option value="">All Travel Types</option>
          <option value="Adventure">Adventure</option>
          <option value="Beach">Beach</option>
          <option value="Road Trip">Road Trip</option>
          <option value="Nature">Nature</option>
        </select>

        <select name="budget" value={filters.budget} onChange={handleChange}>
          <option value="">All Budgets</option>
          <option value="under10000">Under ₹10,000</option>
          <option value="10000-20000">₹10,000 - ₹20,000</option>
          <option value="above20000">Above ₹20,000</option>
        </select>

        <select name="gender" value={filters.gender} onChange={handleChange}>
          <option value="">Any Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <select name="ageGroup" value={filters.ageGroup} onChange={handleChange}>
          <option value="">All Age Groups</option>
          <option value="18-25">18 - 25 Years</option>
          <option value="26-35">26 - 35 Years</option>
          <option value="36-45">36 - 45 Years</option>
        </select>

        <select name="duration" value={filters.duration} onChange={handleChange}>
          <option value="">Any Trip Duration</option>
          <option value="1-3 days">1 - 3 Days</option>
          <option value="4-7 days">4 - 7 Days</option>
          <option value="7+ days">7+ Days</option>
        </select>

        <button type="submit">Search Companions</button>

      </form>

      {/* Results and Sorting */}

      <div className="filter-actions">
        <p>
          <strong>{filteredTravelers.length}</strong> Companions Found
        </p>

        <button
          type="button"
          className="clear-filters-btn"
          onClick={clearFilters}
        >
          Clear All Filters
        </button>

        <select
          className="sort-companions"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Sort By</option>
          <option value="budgetLow">Budget: Low to High</option>
          <option value="budgetHigh">Budget: High to Low</option>
        </select>
      </div>

      {/* Companion Cards */}

      <div className="companion-container">

        {filteredTravelers.length > 0 ? (
          filteredTravelers.map((traveler) => (

            <div className="companion-card" key={traveler.id}>

              <img src={traveler.image} alt={traveler.name} />
               
               <div className="companion-card-badge">
  {traveler.travelType}
</div>

              <div className="companion-card-overlay">

                <h3>{traveler.name}</h3>

                <p className="companion-location">
                  📍 {traveler.location}
                </p>

                <div className="companion-details">
                  <p>✈ Destination: {traveler.destination}</p>
                  <p>♥ Interest: {traveler.interest}</p>
                  <p>💰 Budget: {traveler.budgetText}</p>
                </div>

                <div className="companion-card-actions">

                  <Link
                    to="/travel-profile"
                    className="view-profile-btn"
                  >
                    View Profile →
                  </Link>

                  <button
                    type="button"
                    className="like-profile-btn"
                    aria-label={`Like ${traveler.name}'s profile`}
                    title="Like Profile"
                  >
                    ♡
                  </button>

                </div>

              </div>

            </div>

          ))
        ) : (
          <div className="no-companions">
            <h3>No Travel Companions Found</h3>
            <p>Try changing your filters to find more travellers.</p>
          </div>
        )}

      </div>

    </div>
  );
}

export default FindCompanion;