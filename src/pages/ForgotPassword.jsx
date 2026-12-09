import React from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword() {
  return (
    <div className="forgot-password-page">
      <div className="forgot-password-card">

        <div className="forgot-icon">🔐</div>

        <h1>Forgot Password?</h1>

        <p>
          Don't worry! Enter your registered email address
          and we'll help you reset your password.
        </p>

        <form>
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your registered email"
            required
          />

          <button type="submit">
            Send Reset Link
          </button>
        </form>

        <Link to="/login" className="back-to-login">
          ← Back to Login
        </Link>

      </div>
    </div>
  );
}

export default ForgotPassword;