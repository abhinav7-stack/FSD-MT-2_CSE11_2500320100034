
const express = require("express");
const router = express.Router();

const {
    createCustomer,
    getAllCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer
} = require("../controllers/customerController");

const {
    customerValidation,
    idValidation,
    validate
} = require("../validators/customerValidators");

// Register customer
router.post("/", customerValidation, validate, createCustomer);

// Get all customers
router.get("/", getAllCustomers);

// Get customer by ID
router.get("/:id", idValidation, validate, getCustomerById);

// Update customer
router.put("/:id", idValidation, customerValidation, validate, updateCustomer);

// Delete customer
router.delete("/:id", idValidation, validate, deleteCustomer);

module.exports = router;
