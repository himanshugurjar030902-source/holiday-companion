import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">

      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>Have questions? We would love to hear from you.</p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Get In Touch</h2>

          <p>
            Have a question about travelling or need help using
            Holiday Companion? Contact our support team.
          </p>

          <div className="contact-detail">
            <h3>Email</h3>
            <p>support@holidaycompanion.com</p>
          </div>

          <div className="contact-detail">
            <h3>Location</h3>
            <p>India</p>
          </div>

        </div>

        <div className="contact-form-container">

          <h2>Send Us a Message</h2>

          <form className="contact-form">

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                placeholder="Enter subject"
                required
              />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                required
              ></textarea>
            </div>

            <button type="submit">Send Message</button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Contact;