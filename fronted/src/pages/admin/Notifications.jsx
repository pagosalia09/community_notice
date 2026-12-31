
import React, { useState } from "react";

const Notifications = () => {
  const [notifications] = useState([]);

  return (
    <div className="notifications-page">
      <h2>Notifications</h2>
      <p>View your latest notifications.</p>

      <div className="notification-list">
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <div
              className="notification-card"
              key={notification._id}
            >
              <h4>{notification.title}</h4>
              <p>{notification.message}</p>

              <small>
                {notification.createdAt
                  ? new Date(notification.createdAt).toLocaleString()
                  : "N/A"}
              </small>
            </div>
          ))
        ) : (
          <p>No Notifications Found</p>
        )}
      </div>
    </div>
  );
};

export default Notifications;
