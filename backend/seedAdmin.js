require("dotenv").config();
//admin account should not be created through the public customer signup page.
const connectToMongo = require("./config/db");
const User = require("./models/User");
const bcrypt = require("bcryptjs");

const createAdmin = async () => {
  await connectToMongo();

  try {
    const email = process.env.ADMIN_EMAIL.toLowerCase();

    const existingAdmin = await User.findOne({ email });

    if (existingAdmin) {
      console.log("Admin already exists");
      return;
    }

    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      12
    );

    await User.create({
      name: process.env.ADMIN_NAME,
      email,
      password: hashedPassword,
      phone: "0000000000",
      role: "admin"
    });

    console.log("Admin created successfully");

  } catch (error) {
    console.error(error);
  } finally {
    const mongoose = require("mongoose");
    await mongoose.disconnect();
  }
};

createAdmin();