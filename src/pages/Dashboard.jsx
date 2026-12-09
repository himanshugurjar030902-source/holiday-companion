import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="dashboard">

      {/* Mobile Header */}
      <div className="mobile-dashboard-header">
        <button
          className="sidebar-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle sidebar"
        >
          ☰
        </button>

        <h2>Holiday Companion</h2>
      </div>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`dashboard-sidebar ${
          sidebarOpen ? "sidebar-open" : ""
        }`}
      >
        <h2 className="dashboard-logo">Holiday Companion</h2>

        <nav className="dashboard-nav">
          <Link to="/dashboard" className="active" onClick={closeSidebar}>Dashboard</Link>
          <Link to="/travel-profile" onClick={closeSidebar}>My Profile</Link>
          <Link to="/create-trip" onClick={closeSidebar}>Create a Trip</Link>
          <Link to="/find-companion" onClick={closeSidebar}>Find Companion</Link>
          <Link to="/subscription" onClick={closeSidebar}>Subscription</Link>
          <Link to="/contact" onClick={closeSidebar}>Support</Link>
          <Link to="/my-trips" onClick={closeSidebar}>My Trips</Link>
          <Link to="/notifications" onClick={closeSidebar}>Notifications</Link>
          <Link to="/my-connections" onClick={closeSidebar}>My Connections</Link>
          <Link to="/edit-profile" onClick={closeSidebar}>Edit Profile</Link>
          <Link to="/safety-guidelines" onClick={closeSidebar}>🛡️ Safety Guidelines</Link>
          <Link to="/report-user" onClick={closeSidebar}>🚨 Report User</Link>
          <Link to="/feedback" onClick={closeSidebar}>⭐ Share Feedback</Link>
        </nav>

        <Link
          to="/login"
          className="dashboard-logout"
          onClick={closeSidebar}
        >
          Logout
        </Link>
      </aside>

      {/* Main Dashboard Content */}
      <main className="dashboard-main">

        {/* Welcome Header */}
        <div className="dashboard-header">
          <div>
            <h1>Welcome Back, Rahul! 👋</h1>
            <p>Manage your trips and explore new travel opportunities.</p>
          </div>

          <div className="dashboard-user">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="User"
            />
            <span>Rahul Sharma</span>
          </div>
        </div>

        {/* Statistics Cards */}
        <section className="dashboard-stats">

          <div className="stat-card">
            <h3>My Trips</h3>
            <h2>05</h2>
            <p>Total trips created</p>
          </div>

          <div className="stat-card">
            <h3>Connections</h3>
            <h2>12</h2>
            <p>Travel companions</p>
          </div>

          <div className="stat-card">
            <h3>Upcoming Trips</h3>
            <h2>02</h2>
            <p>Trips planned</p>
          </div>

          <div className="stat-card">
            <h3>Profile Views</h3>
            <h2>28</h2>
            <p>People viewed your profile</p>
          </div>

        </section>

        {/* Main Dashboard Sections */}
        <section className="dashboard-content">

          <div className="dashboard-box upcoming-trip">
            <h2>Upcoming Trip</h2>

            <div className="trip-info">
              <img
                src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23"
                alt="Manali"
              />

              <div>
                <h3>Manali, Himachal Pradesh</h3>
                <p>📅 20 December 2026</p>
                <p>👥 3 Travellers</p>
                <p>💰 ₹15,000 Budget</p>
              </div>
            </div>

            <Link to="/create-trip" className="dashboard-btn">
              Manage Trip
            </Link>
          </div>

          <div className="dashboard-box quick-actions">
            <h2>Quick Actions</h2>

            <Link to="/create-trip">+ Create New Trip</Link>
            <Link to="/find-companion">Find Travel Companion</Link>
            <Link to="/travel-profile">View My Profile</Link>
            <Link to="/subscription">Explore Subscription Plans</Link>
          </div>

        </section>

        {/* Recent Activity */}
        <section className="dashboard-box recent-activity">
          <h2>Recent Activity</h2>

          <div className="activity-item">
            <span>✓</span>
            <p>You created a new trip to Manali.</p>
            <small>Today</small>
          </div>

          <div className="activity-item">
            <span>✓</span>
            <p>You connected with a new travel companion.</p>
            <small>Yesterday</small>
          </div>

          <div className="activity-item">
            <span>✓</span>
            <p>You updated your travel profile.</p>
            <small>2 days ago</small>
          </div>

        </section>

      </main>
    </div>
  );
}

export default Dashboard;