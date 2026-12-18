const { body, param, query } = require("express-validator");

const createRoomRules = [
  body("roomNumber")
    .trim()
    .notEmpty().withMessage("roomNumber is required")
    .isLength({ max: 20 }).withMessage("roomNumber cannot exceed 20 characters"),
  body("roomType")
    .trim()
    .toLowerCase()
    .isIn(["single", "double", "deluxe"])
    .withMessage("roomType must be single, double, or deluxe"),
  body("pricePerNight")
    .exists().withMessage("pricePerNight is required")
    .bail()
    .isFloat({ gt: 0 }).withMessage("pricePerNight must be a number greater than 0")
    .toFloat(),
  body("capacity")
    .exists().withMessage("capacity is required")
    .bail()
    .isInt({ min: 1, max: 20 }).withMessage("capacity must be a whole number between 1 and 20")
    .toInt(),
  body("amenities")
    .optional()
    .isArray().withMessage("amenities must be an array of strings"),
  body("amenities.*")
    .optional()
    .isString().withMessage("Each amenity must be text")
    .trim()
    .notEmpty().withMessage("Amenity values cannot be empty"),
  body("status")
    .optional()
    .trim()
    .toLowerCase()
    .isIn(["available", "maintenance"])
    .withMessage("status must be available or maintenance")
];

const updateRoomRules = [
  param("id").isMongoId().withMessage("Invalid room ID"),
  body().custom(value => {
    const allowed = ["roomNumber", "roomType", "pricePerNight", "capacity", "amenities", "status"];
    const keys = Object.keys(value);
    if (keys.length === 0) throw new Error("Provide at least one field to update");
    const unknown = keys.filter(key => !allowed.includes(key));
    if (unknown.length) throw new Error(`Unknown field(s): ${unknown.join(", ")}`);
    return true;
  }),
  body("roomNumber").optional().trim().notEmpty().withMessage("roomNumber cannot be empty")
    .isLength({ max: 20 }).withMessage("roomNumber cannot exceed 20 characters"),
  body("roomType").optional().trim().toLowerCase()
    .isIn(["single", "double", "deluxe"]).withMessage("roomType must be single, double, or deluxe"),
  body("pricePerNight").optional().isFloat({ gt: 0 })
    .withMessage("pricePerNight must be a number greater than 0").toFloat(),
  body("capacity").optional().isInt({ min: 1, max: 20 })
    .withMessage("capacity must be a whole number between 1 and 20").toInt(),
  body("amenities").optional().isArray().withMessage("amenities must be an array of strings"),
  body("amenities.*").optional().isString().trim().notEmpty()
    .withMessage("Each amenity must be non-empty text"),
  body("status").optional().trim().toLowerCase()
    .isIn(["available", "maintenance"]).withMessage("status must be available or maintenance")
];

const idRules = [
  param("id").isMongoId().withMessage("Invalid room ID")
];

const listRoomRules = [
  query("status").optional().isIn(["available", "maintenance"])
    .withMessage("status filter must be available or maintenance"),
  query("roomType").optional().isIn(["single", "double", "deluxe"])
    .withMessage("roomType filter must be single, double, or deluxe")
];

module.exports = { createRoomRules, updateRoomRules, idRules, listRoomRules };