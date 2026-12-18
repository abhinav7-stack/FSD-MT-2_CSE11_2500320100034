const express = require("express");
const roomRoutes = require("./routes/roomRoutes");
const errorHandler = require("./middleware/errorHandler");
const notFound = require("./middleware/notFound");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Hotel Room Booking Management API - Module 1",
    endpoints: {
      rooms: "/api/rooms"
    }
  });
});

app.use("/api/rooms", roomRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;