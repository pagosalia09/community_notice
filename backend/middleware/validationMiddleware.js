
const validationMiddleware = (req, res, next) => {
  const errors = [];

  if (req.body.email !== undefined) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(req.body.email)) {
      errors.push("Please enter a valid email address.");
    }
  }

  if (req.body.password !== undefined && req.body.password.length < 6) {
    errors.push("Password must be at least 6 characters long.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation Failed",
      errors
    });
  }

  next();
};

module.exports = validationMiddleware;
