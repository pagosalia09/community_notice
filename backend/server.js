
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

// Import Config and Middleware
const connectDB = require("./config/db");
const errorMiddleware = require("./middleware/errorMiddleware");

// Import Routes
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const userRoutes = require("./routes/userRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const noticeRoutes = require("./routes/noticeRoutes");
const noticeApprovalRoutes = require("./routes/noticeApprovalRoutes");
const savedNoticeRoutes = require("./routes/savedNoticeRoutes");
const activityLogRoutes = require("./routes/activityLogRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const notificationRoutes = require("./routes/notificationRoutes");

// Load Environment Variables
dotenv.config();

// Initialize Express App
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
  res.send("Community Notice Board Backend is Running!");
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/user", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/notices", noticeRoutes);
app.use("/api/notice-approval", noticeApprovalRoutes);
app.use("/api/saved-notices", savedNoticeRoutes);
app.use("/api/activity-logs", activityLogRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/notifications", notificationRoutes);

// Error Middleware
app.use(errorMiddleware);

// Server Port
const PORT = process.env.PORT || 5000;

// Connect MongoDB and Start Server
connectDB();

app.listen(PORT, "127.0.0.1", () => {
  console.log(`Server is running at http://127.0.0.1:${PORT}`);
});
