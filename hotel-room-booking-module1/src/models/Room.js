const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    roomNumber: {
      type: String,
      required: [true, "Room number is required"],
      unique: true,
      trim: true,
      uppercase: true,
      minlength: [1, "Room number cannot be empty"],
      maxlength: [20, "Room number cannot exceed 20 characters"]
    },
    roomType: {
      type: String,
      required: [true, "Room type is required"],
      enum: {
        values: ["single", "double", "deluxe"],
        message: "Room type must be single, double, or deluxe"
      },
      lowercase: true,
      trim: true
    },
    pricePerNight: {
      type: Number,
      required: [true, "Price per night is required"],
      min: [0.01, "Price per night must be greater than 0"]
    },
    capacity: {
      type: Number,
      required: [true, "Room capacity is required"],
      min: [1, "Capacity must be at least 1"],
      max: [20, "Capacity cannot exceed 20"],
      validate: {
        validator: Number.isInteger,
        message: "Capacity must be a whole number"
      }
    },
    amenities: {
      type: [String],
      default: [],
      validate: {
        validator: function (items) {
          return items.every(item => typeof item === "string" && item.trim().length > 0);
        },
        message: "Amenities must contain non-empty text values"
      }
    },
    status: {
      type: String,
      enum: {
        values: ["available", "maintenance"],
        message: "Status must be available or maintenance"
      },
      default: "available",
      lowercase: true,
      trim: true
    }
  },
  {
    timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" },
    versionKey: false
  }
);

roomSchema.index({ roomNumber: 1 }, { unique: true });

module.exports = mongoose.model("Room", roomSchema);