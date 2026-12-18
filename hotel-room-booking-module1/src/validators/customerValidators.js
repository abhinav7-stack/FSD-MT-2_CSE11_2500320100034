
const { body, param } = require("express-validator");
const validate = require("../middleware/validate");

const customerValidation = [
    body("customerName")
        .trim()
        .notEmpty().withMessage("Customer name is required")
        .isLength({ min: 2 }).withMessage("Name must contain at least 2 characters"),

    body("email")
        .trim()
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Enter a valid email"),

    body("phone")
        .matches(/^[6-9]\d{9}$/)
        .withMessage("Enter a valid 10-digit Indian mobile number"),

    body("address")
        .trim()
        .notEmpty().withMessage("Address is required"),

    body("idProofType")
        .isIn(["aadhaar", "passport", "driving_license"])
        .withMessage("Invalid ID proof type")
];

const idValidation = [
    param("id").isMongoId().withMessage("Invalid customer ID")
];

module.exports = {
    customerValidation,
    idValidation,
    validate
};
