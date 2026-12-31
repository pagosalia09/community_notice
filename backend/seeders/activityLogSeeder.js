const mongoose = require("mongoose");
const ActivityLog = require("../models/ActivityLog");
const User = require("../models/User");
require("dotenv").config();

const activityLogSeeder = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    const admin = await User.findOne({ role: "admin" });

    if (!admin) {
      throw new Error("Admin not found");
    }

    const activities = [
      {
        adminId: admin._id,
        action: "Add Notice",
        description: "New notice added",
        createAt: new Date("2026-12-25")
      },
      {
        adminId: admin._id,
        action: "Update Notice",
        description: "Water Supply Notice updated",
        createAt: new Date("2026-12-26")
      },
      {
        adminId: admin._id,
        action: "Add Category",
        description: "New category added",
        createAt: new Date("2026-12-27")
      },
      {
        adminId: admin._id,
        action: "Update User",
        description: "User details updated",
        createAt: new Date("2026-12-28")
      },
      {
        adminId: admin._id,
        action: "Delete Notice",
        description: "Old notice deleted",
        createAt: new Date("2026-12-29")
      }
    ];

    for (const activity of activities) {
      await ActivityLog.updateOne(
        {
          adminId: activity.adminId,
          action: activity.action,
          description: activity.description
        },
        { $setOnInsert: activity },
        { upsert: true }
      );
    }

    console.log("Activity Log Seeder Successfully Completed");

    await mongoose.disconnect();
    process.exit(0);

  } catch (error) {
    console.error("Seeder Error:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

activityLogSeeder();