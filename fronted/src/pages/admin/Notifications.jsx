import React, { useCallback, useEffect, useState } from "react";
import { deleteNotification, getAllNotifications, markNotificationAsRead } from "../../services/notificationService";
import { formatDateTime } from "../../utils/formatDate";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadNotifications = useCallback(async () => {
    try {
      setError("");
      const response = await getAllNotifications();
      setNotifications(response.data || []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load notifications.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadNotifications(); }, [loadNotifications]);

  const handleMarkRead = async (notification) => {
    try {
      await markNotificationAsRead(notification._id);
      setNotifications((current) => current.map((item) => item._id === notification._id ? { ...item, isRead: true } : item));
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not mark notification as read.");
    }
  };

  const handleDelete = async (notification) => {
    try {
      await deleteNotification(notification._id);
      setNotifications((current) => current.filter((item) => item._id !== notification._id));
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not delete notification.");
    }
  };

  return (
    <div className="notifications-page">
      <h2>Notifications</h2>
      <p>Updates about notices submitted by users.</p>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="notification-list">
        {loading ? <p>Loading notifications…</p> : notifications.length ? notifications.map((notification) => (
          <article className="notification-card" key={notification._id}>
            <h4>{notification.title} {!notification.isRead && <small>(Unread)</small>}</h4>
            <p>{notification.message}</p>
            <small>{formatDateTime(notification.createdAt)}</small>
            <div className="mt-2">
              {!notification.isRead && <button type="button" onClick={() => handleMarkRead(notification)}>Mark as read</button>}{" "}
              <button type="button" onClick={() => handleDelete(notification)}>Delete</button>
            </div>
          </article>
        )) : <p>No notifications yet. New user notice submissions will appear here.</p>}
      </div>
    </div>
  );
};

export default Notifications;
