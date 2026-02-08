const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: String,

    // for normal login
    password: String,

    // for OAuth
    googleId: String,
    githubId: String,
    avatarUrl: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
