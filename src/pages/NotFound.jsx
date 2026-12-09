import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      <div className="not-found-content">

        <h1>404</h1>

        <h2>Oops! Page Not Found</h2>

        <p>
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back on track!
        </p>

        <div className="not-found-buttons">
          <Link to="/" className="home-btn">
            Back to Home
          </Link>

          <button onClick={() => navigate(-1)} className="back-btn">
            Go Back
          </button>
        </div>

      </div>
    </div>
  );
}

export default NotFound;