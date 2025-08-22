const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const roleAuth = require("../middleware/roleAuth");
const {
  createContent,
  updateContent,
  deleteContent,
  getAllContent
} = require("../controllers/academyController");

// 🔒 Only for professional and editor
router.use(auth, roleAuth("professional", "editor"));

// Routes
router.post("/create", createContent);             // Create
router.get("/all", getAllContent);                 // Read
router.patch("/update/:id", updateContent);        // Update
router.delete("/delete/:id", deleteContent);       // Delete

module.exports = router;
