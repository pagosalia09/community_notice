
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  changePassword
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");
const validationMiddleware = require("../middleware/validationMiddleware");

// User Registration
router.post(
  "/register",
  validationMiddleware,
  registerUser
);

// Admin and User Login
router.post(
  "/login",
  validationMiddleware,
  loginUser
);

// Change Password
router.put(
  "/change-password",
  authMiddleware,
  changePassword
);

module.exports = router;
