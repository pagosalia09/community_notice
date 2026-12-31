const express = require("express");
const router = express.Router();
const {
  getAllNotifications,
  getUnreadNotifications,
  markNotificationAsRead,
  deleteNotification,
} = require("../controllers/notificationController");
const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);
router.get("/", getAllNotifications);
router.get("/unread", getUnreadNotifications);
router.put("/:id/read", markNotificationAsRead);
router.delete("/:id", deleteNotification);

module.exports = router;
