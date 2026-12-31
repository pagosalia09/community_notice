const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
require("dotenv").config();

const userSeeder = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    const users = [
      {
        name: "Rahul Patel",
        email: "rahul@gmail.com",
        password: "User@123",
        mobile: "9876543210",
        address: "Shreeji Residency",
        role: "user",
        status: "active"
      },
      {
        name: "Rahul Patel",
        email: "admin@gmail.com",
        password: "Admin@123",
        mobile: "9876543211",
        address: "Shreeji Residency",
        role: "admin",
        status: "active"
      },
      {
        name: "Jinay Shah",
        email: "jinay@gmail.com",
        password: "User@123",
        mobile: "9876543212",
        address: "Rajkot",
        role: "user",
        status: "active"
      },
      {
        name: "Priya Patel",
        email: "priya@gmail.com",
        password: "User@123",
        mobile: "9876543213",
        address: "Ahmedabad",
        role: "user",
        status: "active"
      },
      {
        name: "Meet Shah",
        email: "meet@gmail.com",
        password: "User@123",
        mobile: "9876543214",
        address: "Botad",
        role: "user",
        status: "active"
      }
    ];

    for (const user of users) {
      const hashedPassword = await bcrypt.hash(user.password, 10);

      await User.updateOne(
        { email: user.email },
        {
          $setOnInsert: {
            ...user,
            password: hashedPassword
          }
        },
        { upsert: true }
      );
    }

    console.log("User Seeder Successfully Completed");

    await mongoose.disconnect();
    process.exit(0);

  } catch (error) {
    console.error("Seeder Error:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

userSeeder();