import React from "react";
import "./CreateTrip.css";

function CreateTrip() {
  return (
    <div className="create-trip-page">

      <div className="trip-container">

        <h1>Plan Your Next Trip</h1>

        <p>Tell us about your journey and find your travel companion.</p>

        <form className="trip-form">

          <div className="form-group">
            <label>Destination</label>
            <input
              type="text"
              placeholder="Where do you want to go?"
              required
            />
          </div>

          <div className="trip-row">

            <div className="form-group">
              <label>Departure Date</label>
              <input type="date" required />
            </div>

            <div className="form-group">
              <label>Return Date</label>
              <input type="date" required />
            </div>

          </div>

          <div className="trip-row">

            <div className="form-group">
              <label>Number of Travellers</label>
              <input type="number" min="1" placeholder="2" required />
            </div>

            <div className="form-group">
              <label>Travel Budget (₹)</label>
              <input type="number" placeholder="Enter your budget" />
            </div>

          </div>

          <div className="form-group">
            <label>Travel Type</label>
            <select required defaultValue="">
              <option value="" disabled>Select travel type</option>
              <option>Adventure</option>
              <option>Relaxation</option>
              <option>Family Trip</option>
              <option>Solo Travel</option>
              <option>Road Trip</option>
            </select>
          </div>

          <div className="form-group">
            <label>Trip Description</label>
            <textarea
              rows="4"
              placeholder="Describe your travel plan..."
            ></textarea>
          </div>

          <button type="submit">Create My Trip</button>

        </form>

      </div>

    </div>
  );
}

export default CreateTrip;