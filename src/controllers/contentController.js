import Content from "../models/Content.js";

export const uploadContent = async (req, res) => {
  try {
    const {
      title,
      description,
      subject,
      start_time,
      end_time
    } = req.body;

    const content = await Content.create({
      title,
      description,
      subject,
      file_path: req.file.path,
      file_type: req.file.mimetype,
      file_size: req.file.size,
      start_time,
      end_time,
      uploaded_by: req.user.id,
      status: "pending"
    });

    res.status(201).json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyContents = async (req, res) => {
  try {
    const contents = await Content.findAll({
      where: { uploaded_by: req.user.id }
    });

    return res.json(contents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateContent = async (req, res) => {
  try {
    const content = await Content.findByPk(req.params.id);

    if (!content) return res.status(404).json({ message: "Not found" });

    await content.update(req.body);

    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteContent = async (req, res) => {
  try {
    const content = await Content.findByPk(req.params.id);

    if (!content) return res.status(404).json({ message: "Not found" });

    await content.destroy();

    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};