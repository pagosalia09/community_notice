
const express = require("express");
const router = express.Router();

const {
  addCategory,
  getAllCategories,
  getCategoryDetails,
  updateCategory,
  deleteCategory
} = require("../controllers/categoryController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// All Category Routes - Admin Only
router.use(authMiddleware, roleMiddleware("admin"));

// Add Category
router.post("/", addCategory);

// View All Categories
router.get("/", getAllCategories);

// View Category Details
router.get("/:id", getCategoryDetails);

// Update Category
router.put("/:id", updateCategory);

// Delete Category
router.delete("/:id", deleteCategory);

module.exports = router;
