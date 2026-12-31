const mongoose = require("mongoose");

const savedNoticeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    noticeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Notice",
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("SavedNotice", savedNoticeSchema);