require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User"); // Adjust path if needed

// Connect to MongoDB using MONGO_URI from .env
mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ Connected to MongoDB");

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: "admin@explory.com" });
    if (existingAdmin) {
      console.log("⚠️ Admin already exists.");
      return mongoose.connection.close();
    }

    // Add admin with plain text password
    const newAdmin = new User({
      name: "Admin",
      email: "admin@explory.com",
      password: "admin123",  // plain text for testing
      role: "admin"
    });

    await newAdmin.save();
    console.log("✅ Admin added successfully.");

    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("❌ Error connecting to DB:", err);
  });

