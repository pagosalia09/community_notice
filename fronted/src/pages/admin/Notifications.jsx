import React, { useCallback, useEffect, useState } from "react";
import { FaBell, FaCheck, FaTrash } from "react-icons/fa";
import { deleteNotification, getAllNotifications, markNotificationAsRead } from "../../services/notificationService";
import { formatDateTime } from "../../utils/formatDate";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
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
    setBusyId(notification._id);
    try {
      await markNotificationAsRead(notification._id);
      setNotifications((current) => current.map((item) => item._id === notification._id ? { ...item, isRead: true } : item));
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not mark notification as read.");
    } finally {
      setBusyId("");
    }
  };

  const handleDelete = async (notification) => {
    setBusyId(notification._id);
    try {
      await deleteNotification(notification._id);
      setNotifications((current) => current.filter((item) => item._id !== notification._id));
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not delete notification.");
    } finally {
      setBusyId("");
    }
  };

  const unreadCount = notifications.filter((notification) => !notification.isRead).length;

  return (
    <section className="notifications-page">
      <header className="notifications-heading">
        <div>
          <h2>Notifications</h2>
          <p>Updates about notices submitted by users.</p>
        </div>
        <span className="notifications-unread-count">{unreadCount} unread</span>
      </header>

      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      <div className="notification-list">
        {loading ? (
          <div className="notifications-empty">Loading notifications…</div>
        ) : notifications.length ? notifications.map((notification) => (
          <article className={`notification-card${notification.isRead ? " is-read" : " is-unread"}`} key={notification._id}>
            <div className="notification-card-icon"><FaBell aria-hidden="true" /></div>
            <div className="notification-card-content">
              <div className="notification-card-title-row">
                <h3>{notification.title || "Notice update"}</h3>
                {!notification.isRead && <span className="notification-unread-badge">Unread</span>}
              </div>
              <p>{notification.message}</p>
              <time dateTime={notification.createdAt}>{formatDateTime(notification.createdAt)}</time>
            </div>
            <div className="notification-card-actions">
              {!notification.isRead && (
                <button type="button" className="btn btn-secondary" onClick={() => handleMarkRead(notification)} disabled={Boolean(busyId)}>
                  <FaCheck aria-hidden="true" /> Mark read
                </button>
              )}
              <button type="button" className="btn notification-delete-btn" onClick={() => handleDelete(notification)} disabled={Boolean(busyId)} aria-label={`Delete ${notification.title || "notification"}`}>
                <FaTrash aria-hidden="true" /> Delete
              </button>
            </div>
          </article>
        )) : (
          <div className="notifications-empty">
            <span className="notifications-empty-icon"><FaBell aria-hidden="true" /></span>
            <h3>No notifications yet</h3>
            <p>New user notice submissions will appear here.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Notifications;
