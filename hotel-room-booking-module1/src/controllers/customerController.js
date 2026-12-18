
const Customer = require("../models/customer.js");

// 1. Register a new customer
exports.createCustomer = async (req, res) => {
    try {
        const customer = new Customer(req.body);

        const savedCustomer = await customer.save();

        res.status(201).json({
            message: "Customer registered successfully",
            customer: savedCustomer
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// 2. Retrieve all customers
exports.getAllCustomers = async (req, res) => {
    try {
        const customers = await Customer.find();

        res.status(200).json({
            count: customers.length,
            customers: customers
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// 3. Retrieve customer by ID
exports.getCustomerById = async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json(customer);

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid customer ID"
            });
        }

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// 4. Update customer details
exports.updateCustomer = async (req, res) => {
    try {
        const customer = await Customer.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json({
            message: "Customer updated successfully",
            customer: customer
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        if (error.name === "ValidationError" ||
            error.name === "CastError") {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// 5. Delete customer
exports.deleteCustomer = async (req, res) => {
    try {
        const customer = await Customer.findByIdAndDelete(req.params.id);

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json({
            message: "Customer deleted successfully"
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid customer ID"
            });
        }

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};
