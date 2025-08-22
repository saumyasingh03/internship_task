const User = require("../models/User");
const AcademyContent = require("../models/AcademyContent");

// 🔍 Get unverified editors/professionals
exports.getPendingUsers = async (req, res) => {
  try {
    const pendingUsers = await User.find({
      role: { $in: ["editor", "professional"] },
      isVerified: false,
      rejected: { $ne: true }
    }).select("-password");

    res.json(pendingUsers);
  } catch (err) {
    res.status(500).json({ msg: "Failed to fetch pending users" });
  }
};

// ✅ Approve a user
exports.approveUser = async (req, res) => {
  const userId = req.params.id;

  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ msg: "User not found" });

    if (user.isVerified)
      return res.status(400).json({ msg: "User is already verified" });

    user.isVerified = true;
    await user.save();

    res.json({ msg: "User approved successfully", user });
  } catch (err) {
    res.status(500).json({ msg: "Approval failed" });
  }
};

// ❌ Reject a user
exports.rejectUser = async (req, res) => {
  const userId = req.params.id;

  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ msg: "User not found" });

    user.rejected = true;
    await user.save();

    res.json({ msg: "User rejected", user });
  } catch (err) {
    res.status(500).json({ msg: "Rejection failed" });
  }
};


// 📥 Get all pending content
exports.getPendingContent = async (req, res) => {
  try {
    const contents = await AcademyContent.find({ status: "pending" })
      .populate("author", "name role");
    res.json(contents);
  } catch (err) {
    res.status(500).json({ msg: "Failed to fetch pending content" });
  }
};

// ✅ Approve content
exports.approveContent = async (req, res) => {
  const contentId = req.params.id;

  try {
    const content = await AcademyContent.findById(contentId);
    if (!content) return res.status(404).json({ msg: "Content not found" });

    content.status = "approved";
    await content.save();

    res.json({ msg: "Content approved", content });
  } catch (err) {
    res.status(500).json({ msg: "Approval failed" });
  }
};

// ❌ Reject content
exports.rejectContent = async (req, res) => {
  const contentId = req.params.id;

  try {
    const content = await AcademyContent.findById(contentId);
    if (!content) return res.status(404).json({ msg: "Content not found" });

    content.status = "rejected";
    await content.save();

    res.json({ msg: "Content rejected", content });
  } catch (err) {
    res.status(500).json({ msg: "Rejection failed" });
  }
};