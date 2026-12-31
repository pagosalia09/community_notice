
const express = require("express");
const router = express.Router();

const {
  addNotice,
  getAllNotices,
  getNoticeDetails,
  updateNotice,
  deleteNotice,
  searchNotices,
  filterNotices,
  getMyNotices
} = require("../controllers/noticeController");

const authMiddleware = require("../middleware/authMiddleware");

// Add Notice - Admin and User
router.post("/", authMiddleware, addNotice);

// View All Approved Notices
router.get("/", authMiddleware, getAllNotices);

// Search Notices
router.get("/search", authMiddleware, searchNotices);

// Filter Notices
router.get("/filter", authMiddleware, filterNotices);

// View My Notices
router.get("/my-notices", authMiddleware, getMyNotices);

// View Notice Details
router.get("/:id", authMiddleware, getNoticeDetails);

// Edit Own Notice
router.put("/:id", authMiddleware, updateNotice);

// Delete Own Notice
router.delete("/:id", authMiddleware, deleteNotice);

module.exports = router;
