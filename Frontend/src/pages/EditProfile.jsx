import React from "react";
import { Link } from "react-router-dom";
import "./EditProfile.css";

function EditProfile() {
  return (
    <div className="edit-profile-page">

      <div className="edit-profile-header">
        <h1>Edit Your Profile</h1>
        <p>Update your personal details and travel preferences.</p>
      </div>

      <div className="edit-profile-container">

        <div className="profile-photo-section">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="Profile"
          />

          <div>
            <h3>Profile Photo</h3>
            <p>Update your profile picture.</p>
            <input type="file" accept="image/*" />
          </div>
        </div>

        <form className="edit-profile-form">

          <div className="edit-form-group">
            <label>Full Name</label>
            <input type="text" defaultValue="Rahul Sharma" />
          </div>

          <div className="edit-form-group">
            <label>Email Address</label>
            <input type="email" defaultValue="rahul@example.com" />
          </div>

          <div className="edit-form-group">
            <label>Phone Number</label>
            <input type="tel" placeholder="Enter phone number" />
          </div>

          <div className="edit-form-group">
            <label>Current Location</label>
            <input type="text" defaultValue="Indore, Madhya Pradesh" />
          </div>

          <div className="edit-form-group full-width">
            <label>About Me</label>
            <textarea
              rows="4"
              defaultValue="I love exploring new destinations and meeting people who enjoy travelling."
            />
          </div>

          <div className="edit-form-group">
            <label>Travel Interests</label>
            <input
              type="text"
              defaultValue="Adventure, Mountains, Photography"
            />
          </div>

          <div className="edit-form-group">
            <label>Preferred Travel Style</label>
            <select defaultValue="Adventure">
              <option value="Adventure">Adventure</option>
              <option value="Budget">Budget Travel</option>
              <option value="Luxury">Luxury Travel</option>
              <option value="Solo">Solo Travel</option>
              <option value="Group">Group Travel</option>
            </select>
          </div>

          <div className="edit-profile-actions">
            <button type="submit" className="save-profile-btn">
              Save Changes
            </button>

            <Link to="/travel-profile" className="cancel-profile-btn">
              Cancel
            </Link>
          </div>

        </form>

      </div>
    </div>
  );
}

export default EditProfile;