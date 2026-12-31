
const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  getUserDetails,
  updateUser,
  deleteUser
} = require("../controllers/adminController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// All Admin Routes
router.use(authMiddleware, roleMiddleware("admin"));

// Get All Users
router.get("/users", getAllUsers);

// Get User Details
router.get("/users/:id", getUserDetails);

// Update User
router.put("/users/:id", updateUser);

// Delete User
router.delete("/users/:id", deleteUser);

module.exports = router;
