const Project = require("../models/Project");
const User = require("../models/User");
const ogs = require("open-graph-scraper");

exports.createProject = async (req, res) => {
  try {
    const { title, description, website, github, xProfile, creatorName } = req.body;

    let previewTitle = "";
    let previewDescription = "";
    let previewImage = "";

    // Fetch preview from website link
    if (website) {
      const { result } = await ogs({ url: website });

      previewTitle = result.ogTitle || "";
      previewDescription = result.ogDescription || "";
      previewImage = result.ogImage?.url || "";
    }

    const user = await User.findById(req.user.id).select("name");
    const resolvedCreatorName = (creatorName || user?.name || "").trim();

    const project = await Project.create({
      title,
      description,
      website,
      github,
      xProfile,
      creatorName: resolvedCreatorName,

      previewTitle,
      previewDescription,
      previewImage,

      user: req.user.id
    });

    res.json(project);
  } catch (err) {
    console.error(err);
    res.status(500).json(err.message);
  }
};

exports.getProjects = async (req, res) => {
  const projects = await Project.find().populate("user", "name");
  res.json(projects);
};

exports.updateProject = async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) return res.status(404).json("Not found");

  if (project.user.toString() !== req.user.id)
    return res.status(403).json("Not allowed");

  Object.assign(project, req.body);
  await project.save();

  res.json(project);
};

exports.deleteProject = async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) return res.status(404).json("Not found");

  if (project.user.toString() !== req.user.id)
    return res.status(403).json("Not allowed");

  await project.deleteOne();

  res.json("Deleted");
};
