
const express = require("express");
const router = express.Router();

const {
  getAllActivityLogs,
  getActivityLogDetails
} = require("../controllers/activityLogController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// All Routes - Admin Only
router.use(authMiddleware, roleMiddleware("admin"));

// View All Activity Logs
router.get("/", getAllActivityLogs);

// View Activity Log Details
router.get("/:id", getActivityLogDetails);

module.exports = router;
