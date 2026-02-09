const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema(
  {
    title: String,
    description: String,

    website: String,
    github: String,
    xProfile: String,

    creatorName: String,

    // link preview
    previewTitle: String,
    previewDescription: String,
    previewImage: String,

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", ProjectSchema);
