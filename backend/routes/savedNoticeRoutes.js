
const express = require("express");
const router = express.Router();

const {
  saveNotice,
  getSavedNotices,
  removeSavedNotice
} = require("../controllers/savedNoticeController");

const authMiddleware = require("../middleware/authMiddleware");

// All Routes - Admin and User
router.use(authMiddleware);

// Save Notice
router.post("/", saveNotice);

// View Saved Notices
router.get("/", getSavedNotices);

// Remove Saved Notice
router.delete("/:id", removeSavedNotice);

module.exports = router;
