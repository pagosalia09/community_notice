const mongoose = require("mongoose");
const Notice = require("../models/Notice");
const User = require("../models/User");
const Category = require("../models/Category");
require("dotenv").config();

const noticeSeeder = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    const admin = await User.findOne({ role: "admin" });

    const categories = await Category.find();

    if (!admin || categories.length < 5) {
      throw new Error("Admin or Categories not found");
    }

    const notices = [
      {
        title: "Water Supply Notice",
        description: "Water supply closed tomorrow",
        catId: categories.find(c => c.catgName === "Water Supply")._id,
        createBy: admin._id,
        approvalStatus: "approved",
        publishDate: new Date("2026-12-25"),
        expiryDate: new Date("2026-12-30")
      },
      {
        title: "College Holiday Notice",
        description: "College will remain closed on Monday",
        catId: categories.find(c => c.catgName === "Education")._id,
        createBy: admin._id,
        approvalStatus: "approved",
        publishDate: new Date("2026-12-26"),
        expiryDate: new Date("2027-01-05")
      },
      {
        title: "Building Maintenance Notice",
        description: "Building maintenance work will be carried out",
        catId: categories.find(c => c.catgName === "Maintenance")._id,
        createBy: admin._id,
        approvalStatus: "approved",
        publishDate: new Date("2026-12-27"),
        expiryDate: new Date("2027-01-05")
      },
      {
        title: "General Information Notice",
        description: "Please check the notice board for important updates",
        catId: categories.find(c => c.catgName === "General")._id,
        createBy: admin._id,
        approvalStatus: "pending",
        publishDate: new Date("2026-12-28"),
        expiryDate: new Date("2027-01-10")
      },
      {
        title: "Important Announcement",
        description: "Important information for all community members",
        catId: categories.find(c => c.catgName === "Important Notice")._id,
        createBy: admin._id,
        approvalStatus: "approved",
        publishDate: new Date("2026-12-29"),
        expiryDate: new Date("2027-01-15")
      }
    ];

    for (const notice of notices) {
      await Notice.updateOne(
        { title: notice.title, createBy: notice.createBy },
        { $setOnInsert: notice },
        { upsert: true }
      );
    }

    console.log("Notice Seeder Successfully Completed");

    await mongoose.disconnect();
    process.exit(0);

  } catch (error) {
    console.error("Seeder Error:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

noticeSeeder();