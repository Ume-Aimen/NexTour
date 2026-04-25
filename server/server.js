const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const bookingRoutes = require("./routes/bookingRoutes");

const authRoutes = require("./routes/authRoutes");

dotenv.config();

const app = express();

// ✅ Middleware FIRST
app.use(express.json());
app.use(cors());

// ✅ Routes AFTER middleware
app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingRoutes);
// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});
const tourRoutes = require("./routes/tourRoutes");
app.use("/api/tours", tourRoutes);

// DB connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log(err));

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});