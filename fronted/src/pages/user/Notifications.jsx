import React, { useState } from "react";

const Notifications = () => {
  // Temporary data - Backend integration પછી connect કરીશું.
  const [notifications] = useState([
    {
      _id: "1",
      title: "Notice Approved",
      message: "Your Water Supply Notice has been approved.",
      date: "2026-12-30",
    },
    {
      _id: "2",
      title: "Notice Pending",
      message: "Your Electricity Notice is waiting for Admin approval.",
      date: "2026-12-29",
    },
  ]);

  return (
    <div className="container">
      <h2 className="page-title">Notifications</h2>

      <div className="card">
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <div className="notification-item" key={notification._id}>
              <h3>{notification.title}</h3>

              <p>{notification.message}</p>

              <small>{notification.date}</small>

              <hr />
            </div>
          ))
        ) : (
          <p>No notifications available.</p>
        )}
      </div>
    </div>
  );
};

export default Notifications;