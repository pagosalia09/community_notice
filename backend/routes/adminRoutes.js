
const express = require("express");
const router = express.Router();

const {
  addUser,
  getAllUsers,
  getUserDetails,
  updateUser,
  deleteUser
} = require("../controllers/adminController");
const {
  getManagedNotices,
  updateManagedNotice,
  deleteManagedNotice
} = require("../controllers/noticeController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// All Admin Routes
router.use(authMiddleware, roleMiddleware("admin"));

// Get All Users
router.get("/users", getAllUsers);

// Add User
router.post("/users", addUser);

// Get User Details
router.get("/users/:id", getUserDetails);

// Update User
router.put("/users/:id", updateUser);

// Delete User
router.delete("/users/:id", deleteUser);

// Manage all notices (admin only)
router.get("/notices", getManagedNotices);
router.put("/notices/:id", updateManagedNotice);
router.delete("/notices/:id", deleteManagedNotice);

module.exports = router;
