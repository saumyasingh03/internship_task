

const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");

// Example routes
router.post("/register", register);
router.post("/login", login);

module.exports = router; // ✅ Must export the router
