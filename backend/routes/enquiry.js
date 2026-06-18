const express = require("express");
const Registration = require("../models/Registration");

const router = express.Router();

router.post("/enquiry", async (req, res) => {
  const { name, email, phone } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email address",
    });
  }

  if (!/^\d{10}$/.test(phone.replace(/\D/g, ""))) {
    return res.status(400).json({
      success: false,
      message: "Phone number must be 10 digits",
    });
  }

  try {
    // Save to database
    const newRegistration = await Registration.create({
      name,
      email,
      phone,
    });

    console.log("Registration Saved to MongoDB:", newRegistration._id);

    res.status(200).json({
      success: true,
      message: "Registration Submitted Successfully!",
    });
  } catch (error) {
    console.error("Error saving registration:", error);
    res.status(500).json({
      success: false,
      message: "Server error. Could not save registration.",
    });
  }
});

module.exports = router;