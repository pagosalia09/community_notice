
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

// Signed-in users need to read categories to submit notices.
router.get("/", authMiddleware, getAllCategories);
router.get("/:id", authMiddleware, getCategoryDetails);

// Category changes are admin-only.
router.post("/", authMiddleware, roleMiddleware("admin"), addCategory);
router.put("/:id", authMiddleware, roleMiddleware("admin"), updateCategory);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteCategory);

module.exports = router;
