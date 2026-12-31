
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateResponse = require("../utils/generateResponse");
const generateActivityLog = require("../utils/generateActivityLog");

// Add User (Admin)
const addUser = async (req, res) => {
  try {
    const { name, email, password, mobile, address } = req.body;
    if (!name || !email || !password || !mobile || !address) {
      return generateResponse(res, 400, false, "All fields are required");
    }
    if (password.length < 6) {
      return generateResponse(res, 400, false, "Password must be at least 6 characters");
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return generateResponse(res, 400, false, "Email already registered");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      mobile,
      address,
      role: "user",
      status: req.body.status === "inactive" ? "inactive" : "active",
    });

    await generateActivityLog(req.user._id, "Add User", `Admin added user ${user.name}`);
    const safeUser = user.toObject();
    delete safeUser.password;
    return generateResponse(res, 201, true, "User added successfully", safeUser);
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Get All Users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: "user" }).select("-password");

    return generateResponse(
      res, 200, true, "Users fetched successfully", users
    );
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Get User Details
const getUserDetails = async (req, res) => {
  try {
    const user = await User.findOne({
      _id: req.params.id,
      role: "user"
    }).select("-password");

    if (!user) {
      return generateResponse(res, 404, false, "User not found");
    }

    return generateResponse(
      res, 200, true, "User details fetched successfully", user
    );
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Update User
const updateUser = async (req, res) => {
  try {
    const { name, email, mobile, address, status } = req.body;

    const user = await User.findOneAndUpdate(
      { _id: req.params.id, role: "user" },
      { name, email, mobile, address, status },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return generateResponse(res, 404, false, "User not found");
    }

    await generateActivityLog(
      req.user._id,
      "Update User",
      `Admin updated user ${user.name}`
    );

    return generateResponse(
      res, 200, true, "User updated successfully", user
    );
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Delete User
const deleteUser = async (req, res) => {
  try {
    const user = await User.findOneAndDelete({
      _id: req.params.id,
      role: "user"
    });

    if (!user) {
      return generateResponse(res, 404, false, "User not found");
    }

    await generateActivityLog(
      req.user._id,
      "Delete User",
      `Admin deleted user ${user.name}`
    );

    return generateResponse(
      res, 200, true, "User deleted successfully"
    );
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

module.exports = {
  addUser,
  getAllUsers,
  getUserDetails,
  updateUser,
  deleteUser
};
