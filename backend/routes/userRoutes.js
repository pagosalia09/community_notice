
const express = require("express");
const router = express.Router();

const {
  getMyProfile,
  updateMyProfile
} = require("../controllers/userController");

const authMiddleware = require("../middleware/authMiddleware");

// View My Profile
router.get("/profile", authMiddleware, getMyProfile);

// Update My Profile
router.put("/profile", authMiddleware, updateMyProfile);

module.exports = router;
