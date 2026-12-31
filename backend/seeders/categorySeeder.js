const mongoose = require("mongoose");
const Category = require("../models/Category");
require("dotenv").config();

const categorySeeder = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    const categories = [
      {
        catgName: "Water Supply Notice",
        description: "Water supply related notices",
        status: "active"
      },
      {
        catgName: "Water Supply",
        description: "Water related notices",
        status: "active"
      },
      {
        catgName: "Education",
        description: "Educational and academic notices",
        status: "active"
      },
      {
        catgName: "Maintenance",
        description: "Building and maintenance related notices",
        status: "active"
      },
      {
        catgName: "General",
        description: "General information and announcements",
        status: "active"
      },
      {
        catgName: "Important Notice",
        description: "Important announcements for all users",
        status: "active"
      }
    ];

    for (const category of categories) {
      const existingCategory = await Category.findOne({ catgName: category.catgName });
      if (!existingCategory) {
        await Category.create(category);
      } else if (!existingCategory.description?.trim()) {
        await Category.updateOne(
          { _id: existingCategory._id },
          { $set: { description: category.description } }
        );
      }
    }

    console.log("Category Seeder Successfully Completed");

    await mongoose.disconnect();
    process.exit(0);

  } catch (error) {
    console.error("Seeder Error:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

categorySeeder();
