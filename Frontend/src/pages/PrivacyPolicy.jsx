import React from "react";
import "./PrivacyPolicy.css";

function PrivacyPolicy() {
  return (
    <div className="privacy-page">

      <div className="privacy-header">
        <h1>Privacy Policy</h1>
        <p>Your privacy matters to us. Learn how Holiday Companion handles your information.</p>
        <span>Last Updated: December 2026</span>
      </div>

      <div className="privacy-container">

        <section className="privacy-section">
          <h2>1. Introduction</h2>
          <p>
            Welcome to Holiday Companion. We value your privacy and are
            committed to protecting your personal information when you use
            our travel platform.
          </p>
        </section>

        <section className="privacy-section">
          <h2>2. Information We Collect</h2>
          <p>We may collect the following information:</p>
          <ul>
            <li>Name and email address.</li>
            <li>Account login information.</li>
            <li>Travel preferences and interests.</li>
            <li>Trip destinations, dates, and budgets.</li>
            <li>Profile information and connection activity.</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h2>3. How We Use Your Information</h2>
          <p>We use collected information to:</p>
          <ul>
            <li>Create and manage user accounts.</li>
            <li>Help users discover travel companions.</li>
            <li>Manage trip details and travel preferences.</li>
            <li>Improve our website and user experience.</li>
            <li>Provide customer support and important updates.</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h2>4. Data Protection</h2>
          <p>
            We aim to protect user information through appropriate security
            measures. However, no online platform can guarantee complete
            security of information transmitted over the internet.
          </p>
        </section>

        <section className="privacy-section">
          <h2>5. Sharing of Information</h2>
          <p>
            Information displayed on your travel profile or shared through
            connection features may be visible to other users. We do not
            intend to sell personal information to third parties.
          </p>
        </section>

        <section className="privacy-section">
          <h2>6. Cookies</h2>
          <p>
            Our platform may use cookies or similar technologies to improve
            website performance, remember preferences, and understand how
            users interact with our services.
          </p>
        </section>

        <section className="privacy-section">
          <h2>7. Your Privacy Rights</h2>
          <p>
            You may request access to, correction of, or deletion of your
            personal information, subject to applicable laws and platform
            requirements.
          </p>
        </section>

        <section className="privacy-section">
          <h2>8. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact
            our support team through the Contact Us page.
          </p>
        </section>

      </div>
    </div>
  );
}

export default PrivacyPolicy;