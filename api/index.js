const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const app = express();
const Port = process.env.PORT || 5050;

/* Middleware */
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

/* Database Connection */
mongoose
  .connect("mongodb://localhost:27017/CARRENTALS")
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

/* Routes */
const authRoutes = require('./routes/authRoutes');
const carRoutes = require('./routes/carRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const messageRoutes = require('./routes/messageRoutes');

app.use('/api', authRoutes); // Register/Login/Logout are now under /api
app.use('/api/cars', carRoutes);
app.use('/api/reservation', bookingRoutes); // Booking routes (mapped to reservation to keep old clients somewhat compatible if needed, but structure changed)
app.use('/api/messages', messageRoutes);


/* Start Server */
app.listen(Port, () => {
  console.log(`🚀 Server running on http://localhost:${Port}`);
});
