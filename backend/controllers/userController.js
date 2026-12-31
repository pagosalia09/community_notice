
const User = require("../models/User");
const generateResponse = require("../utils/generateResponse");

// Get User Profile
const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    return generateResponse(
      res, 200, true, "Profile fetched successfully", user
    );
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Update User Profile
const updateMyProfile = async (req, res) => {
  try {
    const { name, email, mobile, address } = req.body;

    const existingUser = await User.findOne({
      email,
      _id: { $ne: req.user._id }
    });

    if (existingUser) {
      return generateResponse(
        res, 400, false, "Email already exists"
      );
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, email, mobile, address },
      { new: true, runValidators: true }
    ).select("-password");

    return generateResponse(
      res, 200, true, "Profile updated successfully", user
    );
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

module.exports = {
  getMyProfile,
  updateMyProfile
};
