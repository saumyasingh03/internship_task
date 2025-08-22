const AcademyContent = require("../models/AcademyContent");

// 📥 Create content
exports.createContent = async (req, res) => {
  const { title, type, content, videoUrl } = req.body;

  try {
    const newContent = new AcademyContent({
      title,
      type,
      content,
      videoUrl,
      author: req.user.id,
    });

    await newContent.save();
    res.status(201).json({ msg: "Content created and pending approval", data: newContent });
  } catch (error) {
    res.status(500).json({ msg: "Failed to create content", error });
  }
};

// 🔁 Update content
exports.updateContent = async (req, res) => {
  const { id } = req.params;

  try {
    const content = await AcademyContent.findById(id);
    if (!content) return res.status(404).json({ msg: "Content not found" });

    // Only owner or editor can edit
    if (req.user.id !== content.author.toString() && req.user.role !== "editor") {
      return res.status(403).json({ msg: "Not allowed to update" });
    }

    Object.assign(content, req.body, { status: "pending" }); // reset approval
    await content.save();
    res.json({ msg: "Content updated & sent for review", content });

  } catch (error) {
    res.status(500).json({ msg: "Update failed", error });
  }
};

// ❌ Delete content
exports.deleteContent = async (req, res) => {
  const { id } = req.params;

  try {
    const content = await AcademyContent.findById(id);
    if (!content) return res.status(404).json({ msg: "Content not found" });

    if (req.user.id !== content.author.toString() && req.user.role !== "editor") {
      return res.status(403).json({ msg: "Not allowed to delete" });
    }

    await content.deleteOne();
    res.json({ msg: "Content deleted" });

  } catch (error) {
    res.status(500).json({ msg: "Delete failed", error });
  }
};

// 🔍 Get all content (own content or all if editor)
exports.getAllContent = async (req, res) => {
  try {
    const filter = req.user.role === "editor"
      ? {}
      : { author: req.user.id };

    const contents = await AcademyContent.find(filter).populate("author", "name role");
    res.json(contents);
  } catch (error) {
    res.status(500).json({ msg: "Failed to fetch content", error });
  }
};
