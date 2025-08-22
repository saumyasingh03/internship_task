const express = require("express");
const router = express.Router();
const {
  getPendingUsers,
  approveUser,
  rejectUser,getPendingContent,
  approveContent,
  rejectContent
} = require("../controllers/adminController");

const auth = require("../middleware/auth"); // protects routes
const adminOnly = require("../middleware/adminOnly"); // restricts to admin

// All routes protected and admin-only
router.use(auth, adminOnly);

// GET all unverified editors/professionals
router.get("/pending-users", getPendingUsers);

// Approve user
router.patch("/approve/:id", approveUser);

// Reject user
router.patch("/reject/:id", rejectUser);
router.get("/pending-content", getPendingContent);

// ✅ Approve academy content
router.patch("/approve-content/:id", approveContent);

// ❌ Reject academy content
router.patch("/reject-content/:id", rejectContent);

module.exports = router;
