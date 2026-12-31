
const express = require("express");
const router = express.Router();

const {
  getAdminDashboard,
  getUserDashboard
} = require("../controllers/dashboardController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Admin Dashboard
router.get(
  "/admin",
  authMiddleware,
  roleMiddleware("admin"),
  getAdminDashboard
);

// User Dashboard
router.get(
  "/user",
  authMiddleware,
  roleMiddleware("user"),
  getUserDashboard
);

module.exports = router;
