const mongoose = require("mongoose");

/**
 * Mongoose Schema for Workshop Registrations
 * Includes name, email, phone, and automatically adds createdAt/updatedAt
 */
const registrationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide a name"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Please provide an email address"],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, "Please provide a phone number"],
      trim: true,
    },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt fields
  }
);

// Define and export the Registration model using the schema
const Registration = mongoose.model("Registration", registrationSchema, "workshop_registrations");

module.exports = Registration;
