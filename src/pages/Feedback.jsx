import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Feedback.css";

function Feedback() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedback, setFeedback] = useState({
    name: "",
    category: "",
    message: "",
  });

  const handleChange = (e) => {
    setFeedback({
      ...feedback,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (rating === 0) {
      alert("Please select a rating.");
      return;
    }

    alert("Thank you! Your feedback has been submitted.");

    setRating(0);
    setHoverRating(0);
    setFeedback({
      name: "",
      category: "",
      message: "",
    });
  };

  return (
    <div className="feedback-page">
      <div className="feedback-container">
        <div className="feedback-header">
          <span className="feedback-badge">💬 We Value Your Opinion</span>
          <h1>Share Your Feedback</h1>
          <p>
            Tell us about your experience with Holiday Companion.
            Your suggestions help us improve.
          </p>
        </div>

        <form className="feedback-form" onSubmit={handleSubmit}>
          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={feedback.name}
            onChange={handleChange}
            required
          />

          <label>Rate Your Experience</label>
          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                className={
                  star <= (hoverRating || rating) ? "star active" : "star"
                }
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                aria-label={`Rate ${star} out of 5`}
              >
                ★
              </button>
            ))}
          </div>

          <p className="rating-text">
            {rating === 0 ? "Select your rating" : `${rating} out of 5 stars`}
          </p>

          <label>Feedback Category</label>
          <select
            name="category"
            value={feedback.category}
            onChange={handleChange}
            required
          >
            <option value="">Select a category</option>
            <option value="Website Experience">Website Experience</option>
            <option value="Finding Companions">Finding Companions</option>
            <option value="Trip Planning">Trip Planning</option>
            <option value="Customer Support">Customer Support</option>
            <option value="Suggestions">Suggestions</option>
            <option value="Other">Other</option>
          </select>

          <label>Your Message</label>
          <textarea
            name="message"
            rows="5"
            placeholder="Share your experience or suggestions..."
            value={feedback.message}
            onChange={handleChange}
            required
          />

          <button type="submit" className="feedback-submit-btn">
            Submit Feedback
          </button>

          <Link to="/" className="feedback-home-link">
            Back to Home
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Feedback;