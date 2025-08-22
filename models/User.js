const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },

  password: {
    type: String,
    required: true
  },

  role: {
    type: String,
    enum: ["user", "admin", "editor", "professional"],
    default: "user"
  },

  isVerified: {
    type: Boolean,
    default: function () {
      // Admin and User are auto-verified
      return this.role === "user" || this.role === "admin";
    }
  },

  rejected: {
  type: Boolean,
  default: false
},

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("User", userSchema);
