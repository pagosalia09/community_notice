
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  changePassword,
  forgotAdminPassword,
  resetAdminPassword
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

router.post("/admin/forgot-password", forgotAdminPassword);
router.post("/admin/reset-password", resetAdminPassword);

// Change Password
router.put(
  "/change-password",
  authMiddleware,
  changePassword
);

module.exports = router;
