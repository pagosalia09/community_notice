
const User = require("../models/User");
const Notice = require("../models/Notice");
const Category = require("../models/Category");
const SavedNotice = require("../models/SavedNotice");
const generateResponse = require("../utils/generateResponse");

// Admin Dashboard
const getAdminDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({
      role: "user"
    });

    const totalNotices = await Notice.countDocuments();

    const pendingNotices = await Notice.countDocuments({
      approvalStatus: "pending"
    });

    const totalCategories = await Category.countDocuments();

    return generateResponse(
      res,
      200,
      true,
      "Admin dashboard data fetched successfully",
      {
        totalUsers,
        totalNotices,
        pendingNotices,
        totalCategories
      }
    );

  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// User Dashboard
const getUserDashboard = async (req, res) => {
  try {
    const totalNotices = await Notice.countDocuments({
      approvalStatus: "approved"
    });

    const myNotices = await Notice.countDocuments({
      createBy: req.user._id
    });

    const savedNotices = await SavedNotice.countDocuments({
      userId: req.user._id
    });

    return generateResponse(
      res,
      200,
      true,
      "User dashboard data fetched successfully",
      {
        totalNotices,
        myNotices,
        savedNotices
      }
    );

  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

module.exports = {
  getAdminDashboard,
  getUserDashboard
};
