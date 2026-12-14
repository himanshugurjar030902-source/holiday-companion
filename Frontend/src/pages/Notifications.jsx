import React from "react";
import "./Notifications.css";

function Notifications() {
  const notifications = [
    {
      id: 1,
      title: "New Connection Request",
      message: "Aman Verma sent you a travel connection request.",
      time: "10 minutes ago",
      type: "Connection",
      unread: true,
      icon: "👤",
    },
    {
      id: 2,
      title: "Connection Accepted",
      message: "Priya Sharma accepted your connection request.",
      time: "2 hours ago",
      type: "Connection",
      unread: true,
      icon: "🤝",
    },
    {
      id: 3,
      title: "Upcoming Trip Reminder",
      message: "Your Manali trip is coming up on 20 December 2026.",
      time: "Yesterday",
      type: "Trip",
      unread: false,
      icon: "✈️",
    },
    {
      id: 4,
      title: "Profile Update",
      message: "Your travel profile was successfully updated.",
      time: "2 days ago",
      type: "System",
      unread: false,
      icon: "👤",
    },
    {
      id: 5,
      title: "Subscription Activated",
      message: "Your Premium subscription is now active.",
      time: "3 days ago",
      type: "System",
      unread: false,
      icon: "⭐",
    },
  ];

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <div>
          <h1>Notifications</h1>
          <p>Stay updated with your travel activities and connections.</p>
        </div>

        <button className="mark-all-btn" type="button">
          Mark All as Read
        </button>
      </div>

      <div className="notification-filters">
        <button className="filter-btn active">All</button>
        <button className="filter-btn">Unread</button>
        <button className="filter-btn">Connection</button>
        <button className="filter-btn">Trips</button>
      </div>

      <div className="notifications-list">
        {notifications.map((notification) => (
          <div
            className={`notification-card ${
              notification.unread ? "unread" : ""
            }`}
            key={notification.id}
          >
            <div className="notification-icon">
              {notification.icon}
            </div>

            <div className="notification-content">
              <h3>{notification.title}</h3>
              <p>{notification.message}</p>
              <span>{notification.time}</span>
            </div>

            <div className="notification-actions">
              {notification.unread && (
                <span className="unread-dot"></span>
              )}
              <button type="button">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notifications;