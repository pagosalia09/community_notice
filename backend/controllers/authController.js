
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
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

    if (typeof user.password !== "string" || !user.password) {
      return generateResponse(
        res, 401, false, "This account has no password set. Run the user seeder or register a new account."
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

// Start a local development password reset for an admin account.
const forgotAdminPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return generateResponse(res, 400, false, "Email is required");

    if (process.env.NODE_ENV !== "development") {
      return generateResponse(res, 503, false, "Password reset email delivery is not configured");
    }

    const user = await User.findOne({ email, role: "admin", status: "active" });
    if (!user) {
      return generateResponse(res, 200, true, "If an active admin account matches, a reset token will be provided.");
    }

    const resetToken = crypto.randomBytes(32).toString("hex");
    user.passwordResetToken = crypto.createHash("sha256").update(resetToken).digest("hex");
    user.passwordResetExpires = new Date(Date.now() + 15 * 60 * 1000);
    await user.save();

    return generateResponse(
      res,
      200,
      true,
      "Development reset token generated. It expires in 15 minutes.",
      { resetToken }
    );
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

const resetAdminPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    if (!token || !newPassword) {
      return generateResponse(res, 400, false, "Reset token and new password are required");
    }
    if (newPassword.length < 6) {
      return generateResponse(res, 400, false, "New password must be at least 6 characters");
    }

    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    const user = await User.findOne({
      role: "admin",
      passwordResetToken: tokenHash,
      passwordResetExpires: { $gt: new Date() }
    }).select("+passwordResetToken +passwordResetExpires");

    if (!user) return generateResponse(res, 400, false, "Reset token is invalid or expired");

    user.password = await bcrypt.hash(newPassword, 10);
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();
    return generateResponse(res, 200, true, "Admin password reset successfully");
  } catch (error) {
    return generateResponse(res, 500, false, error.message);
  }
};

module.exports = {
  registerUser,
  loginUser,
  changePassword,
  forgotAdminPassword,
  resetAdminPassword
};
