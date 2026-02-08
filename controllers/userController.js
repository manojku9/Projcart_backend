const User = require("../models/User");
const Project = require("../models/Project");

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    const projects = await Project.find({ user: req.user.id });

    res.json({
      user,
      projects
    });
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.updateMe = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json("Name is required");

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) return res.status(404).json("User not found");

    res.json({ user });
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.deleteMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) return res.status(404).json("User not found");

    await Project.deleteMany({ user: req.user.id });
    await user.deleteOne();

    res.json({ message: "Account deleted" });
  } catch (err) {
    res.status(500).json(err.message);
  }
};
