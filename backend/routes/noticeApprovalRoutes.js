
const express = require("express");
const router = express.Router();

const {
  getPendingNotices,
  approveNotice,
  rejectNotice,
  getNoticeHistory
} = require("../controllers/noticeApprovalController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// All Routes - Admin Only
router.use(authMiddleware, roleMiddleware("admin"));

// View Pending Notices
router.get("/pending", getPendingNotices);

// Approve Notice
router.put("/approve/:id", approveNotice);

// Reject Notice
router.put("/reject/:id", rejectNotice);

// View Notice History
router.get("/history", getNoticeHistory);

module.exports = router;
