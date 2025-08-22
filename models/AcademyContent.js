const mongoose = require("mongoose");

const academyContentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ["blog", "video", "post"],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  videoUrl: String, // for type === video
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model("AcademyContent", academyContentSchema);
