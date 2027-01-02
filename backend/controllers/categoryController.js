
const Category = require("../models/Category");
const Notice = require("../models/Notice");
const generateResponse = require("../utils/generateResponse");
const generateActivityLog = require("../utils/generateActivityLog");

// Add Category
const addCategory = async (req, res) => {
  try {
    const { catgName, description, status } = req.body;

    if (!catgName || !description) {
      return generateResponse(
        res, 400, false, "Category name and description are required"
      );
    }

    const existingCategory = await Category.findOne({ catgName });

    if (existingCategory) {
      return generateResponse(
        res, 400, false, "Category already exists"
      );
    }

    const category = await Category.create({
      catgName,
      description,
      status
    });

    await generateActivityLog(
      req.user._id,
      "Add Category",
      `Admin added category ${catgName}`
    );

    return generateResponse(
      res, 201, true, "Category added successfully", category
    );
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Get All Categories
const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find();

    return generateResponse(
      res, 200, true, "Categories fetched successfully", categories
    );
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Get Category Details
const getCategoryDetails = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return generateResponse(
        res, 404, false, "Category not found"
      );
    }

    return generateResponse(
      res, 200, true, "Category details fetched successfully", category
    );
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Update Category
const updateCategory = async (req, res) => {
  try {
    const { catgName, description, status } = req.body;

    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { catgName, description, status },
      { new: true, runValidators: true }
    );

    if (!category) {
      return generateResponse(
        res, 404, false, "Category not found"
      );
    }

    await generateActivityLog(
      req.user._id,
      "Update Category",
      `Admin updated category ${category.catgName}`
    );

    return generateResponse(
      res, 200, true, "Category updated successfully", category
    );
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Delete Category
const deleteCategory = async (req, res) => {
  try {
    const linkedNoticeCount = await Notice.countDocuments({ catId: req.params.id });
    if (linkedNoticeCount > 0) {
      return generateResponse(
        res,
        409,
        false,
        `This category is used by ${linkedNoticeCount} notice${linkedNoticeCount === 1 ? "" : "s"}. Move or delete those notices before deleting the category.`
      );
    }

    const category = await Category.findByIdAndDelete(req.params.id);

    if (!category) {
      return generateResponse(
        res, 404, false, "Category not found"
      );
    }

    await generateActivityLog(
      req.user._id,
      "Delete Category",
      `Admin deleted category ${category.catgName}`
    );

    return generateResponse(
      res, 200, true, "Category deleted successfully"
    );
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

module.exports = {
  addCategory,
  getAllCategories,
  getCategoryDetails,
  updateCategory,
  deleteCategory
};
