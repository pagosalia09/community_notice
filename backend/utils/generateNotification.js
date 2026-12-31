const Notification = require("../models/Notification");

const generateNotification = async (userId, title, message) => {
  return Notification.create({ userId, title, message });
};

module.exports = generateNotification;
