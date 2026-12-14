import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ReportUser.css";

function ReportUser() {
  const [formData, setFormData] = useState({
    reportedUser: "",
    reason: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your report has been submitted successfully!");
    setFormData({
      reportedUser: "",
      reason: "",
      description: "",
    });
  };

  return (
    <div className="report-page">
      <div className="report-container">
        <div className="report-header">
          <span className="report-badge">🛡️ User Safety</span>
          <h1>Report a User</h1>
          <p>
            Help us keep Holiday Companion safe. Report suspicious or
            inappropriate behaviour.
          </p>
        </div>

        <form className="report-form" onSubmit={handleSubmit}>
          <div className="report-warning">
            ⚠️ Please provide accurate information. False reports may affect
            other users.
          </div>

          <label>Reported User's Name</label>
          <input
            type="text"
            name="reportedUser"
            placeholder="Enter user's name"
            value={formData.reportedUser}
            onChange={handleChange}
            required
          />

          <label>Reason for Reporting</label>
          <select
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            required
          >
            <option value="">Select a reason</option>
            <option value="Fake Profile">Fake Profile</option>
            <option value="Harassment">Harassment or Bullying</option>
            <option value="Scam">Payment Scam or Fraud</option>
            <option value="Inappropriate Behaviour">
              Inappropriate Behaviour
            </option>
            <option value="Suspicious Activity">Suspicious Activity</option>
            <option value="Other">Other</option>
          </select>

          <label>Describe the Issue</label>
          <textarea
            name="description"
            rows="5"
            placeholder="Explain what happened..."
            value={formData.description}
            onChange={handleChange}
            required
          />

          <button type="submit" className="report-submit-btn">
            Submit Report
          </button>

          <Link to="/safety-guidelines" className="report-back-link">
            Read Safety Guidelines
          </Link>
        </form>
      </div>
    </div>
  );
}

export default ReportUser;