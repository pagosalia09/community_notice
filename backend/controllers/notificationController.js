const Notification = require("../models/Notification");
const generateResponse = require("../utils/generateResponse");

const getAllNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ userId: req.user._id }).sort({ createdAt: -1 });
    return generateResponse(res, 200, true, "Notifications fetched successfully", notifications);
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

const getUnreadNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ userId: req.user._id, isRead: false }).sort({ createdAt: -1 });
    return generateResponse(res, 200, true, "Unread notifications fetched successfully", notifications);
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

const markNotificationAsRead = async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { isRead: true },
      { new: true }
    );
    if (!notification) return generateResponse(res, 404, false, "Notification not found");
    return generateResponse(res, 200, true, "Notification marked as read", notification);
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

const deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!notification) return generateResponse(res, 404, false, "Notification not found");
    return generateResponse(res, 200, true, "Notification deleted successfully");
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

module.exports = {
  getAllNotifications,
  getUnreadNotifications,
  markNotificationAsRead,
  deleteNotification,
};
