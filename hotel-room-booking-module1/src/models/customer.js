
const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
    customerName: {
        type: String,
        required: [true, "Customer name is required"],
        trim: true,
        minlength: [2, "Name must contain at least 2 characters"]
    },

    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email"]
    },

    phone: {
        type: String,
        required: [true, "Phone number is required"],
        match: [/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"]
    },

    address: {
        type: String,
        required: [true, "Address is required"],
        trim: true
    },

    idProofType: {
        type: String,
        required: [true, "ID proof type is required"],
        enum: ["aadhaar", "passport", "driving_license"]
    },

    createdAt: {
        type: Date,
        default: Date.now,
        immutable: true
    }
});

module.exports = mongoose.model("Customer", customerSchema);
