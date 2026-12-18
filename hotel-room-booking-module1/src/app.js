
const express = require("express");

const app = express();

// Middleware to read JSON data
app.use(express.json());

// Room Management Routes (Module 1)
const roomRoutes = require("./routes/roomRoutes");
app.use("/api/rooms", roomRoutes);

// Customer Management Routes (Module 2)
const customerRoutes = require("./routes/customerRoutes");
app.use("/api/customers", customerRoutes);

// Booking Management Routes (Module 3)
// Add this later when bookingRoutes.js is created.
// const bookingRoutes = require("./routes/bookingRoutes");
// app.use("/api/bookings", bookingRoutes);

// Route not found middleware
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.method} ${req.originalUrl}`
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

module.exports = app;
