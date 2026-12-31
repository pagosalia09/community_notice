const mongoose = require("mongoose");

const activityLogSchema = new mongoose.Schema(
  {
    adminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    action: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    createAt: {
      type: Date,
      default: Date.now
    }
  }
);

module.exports = mongoose.model("ActivityLog", activityLogSchema);