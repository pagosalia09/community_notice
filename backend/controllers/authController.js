
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");
const generateResponse = require("../utils/generateResponse");

// User Registration
const registerUser = async (req, res) => {
  try {
    const { name, email, password, mobile, address } = req.body;

    if (!name || !email || !password || !mobile || !address) {
      return generateResponse(
        res, 400, false, "All fields are required"
      );
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return generateResponse(
        res, 400, false, "Email already registered"
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      mobile,
      address,
      role: "user"
    });

    return generateResponse(
      res, 201, true, "Registration successful",
      { id: user._id }
    );

  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return generateResponse(
        res, 400, false, "Email and password are required"
      );
    }

    const user = await User.findOne({ email });

    if (!user) {
      return generateResponse(
        res, 401, false, "Invalid email or password"
      );
    }

    if (user.status !== "active") {
      return generateResponse(
        res, 403, false, "Your account is inactive"
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return generateResponse(
        res, 401, false, "Invalid email or password"
      );
    }

    const token = generateToken(user._id, user.role);

    return generateResponse(
      res, 200, true, "Login successful",
      {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      }
    );

  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

// Change Password
const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return generateResponse(
        res, 400, false, "Both passwords are required"
      );
    }

    if (newPassword.length < 6) {
      return generateResponse(
        res, 400, false, "New password must be at least 6 characters"
      );
    }

    const user = await User.findById(req.user._id);

    const isMatch = await bcrypt.compare(
      oldPassword, user.password
    );

    if (!isMatch) {
      return generateResponse(
        res, 400, false, "Old password is incorrect"
      );
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    return generateResponse(
      res, 200, true, "Password changed successfully"
    );

  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

module.exports = {
  registerUser,
  loginUser,
  changePassword
};
