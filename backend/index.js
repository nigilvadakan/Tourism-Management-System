require("dotenv").config();


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");
const Booking = require("./models/Booking");
const serviceRoutes = require("./routes/service");




const app = express();


app.use(express.json());
app.use(cors());
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB connected"))
  .catch((err) => console.log(err));

// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("DB connected"))
//   .catch((err) => console.log(err));

const PORT = 3000;
app.use("/api/services", serviceRoutes);
// Sign Up Route
app.post("/api/signup", async (req, res) => {
  const { name, email, password, role = "user" } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    const newUser = new User({ name, email, password, role });
    await newUser.save();

    res.status(201).json({ message: "User registered" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});


// Login Route
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user || user.password !== password)
      return res.status(401).json({ message: "Invalid email or password" });

    res.status(200).json({
      message: "Login successful",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role // 👈 include role
      }
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Save Booking Route
// Save Booking Route with user name & email
app.post("/api/bookings", async (req, res) => {
  const { userId, serviceName, amount, paymentMethod, contact } = req.body;

  try {
    // ✅ 1. Get the user info using userId
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // ✅ 2. Save booking with user info
    const booking = new Booking({
      userId,
      name: user.name,       // NEW
      email: user.email,     // NEW
      serviceName,
      amount,
      paymentMethod,
      contact,
    });

    await booking.save();

    res.status(201).json({ message: "Booking confirmed", booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
// Get All Bookings (for admin dashboard)
app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 }); // latest first
    res.status(200).json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
});

const packageRoutes = require("./routes/package");
app.use("/api/packages", packageRoutes); // ✅ ADD THIS LINE


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
