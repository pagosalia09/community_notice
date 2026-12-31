const mongoose = require("mongoose");
const SavedNotice = require("../models/SavedNotice");
const User = require("../models/User");
const Notice = require("../models/Notice");
require("dotenv").config();

const savedNoticeSeeder = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    const users = await User.find({ role: "user" });
    const notices = await Notice.find();

    if (users.length < 4 || notices.length < 5) {
      throw new Error("Users or Notices not found");
    }

    const savedNotices = [
      { userId: users[0]._id, noticeId: notices[0]._id },
      { userId: users[1]._id, noticeId: notices[1]._id },
      { userId: users[2]._id, noticeId: notices[2]._id },
      { userId: users[3]._id, noticeId: notices[3]._id },
      { userId: users[0]._id, noticeId: notices[4]._id }
    ];

    for (const saved of savedNotices) {
      await SavedNotice.updateOne(
        { userId: saved.userId, noticeId: saved.noticeId },
        { $setOnInsert: saved },
        { upsert: true }
      );
    }

    console.log("Saved Notice Seeder Successfully Completed");

    await mongoose.disconnect();
    process.exit(0);

  } catch (error) {
    console.error("Seeder Error:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

savedNoticeSeeder();