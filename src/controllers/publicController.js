import { getLiveContent as getLiveContentService } from "../services/schedulerService.js";

export const getLiveContent = async (req, res) => {
  try {
    const { teacherId } = req.params;
    const { subject } = req.query;


    const content = await getLiveContentService(teacherId, subject);
    if (!content) {
      return res.json({ message: "No content available" });
    }
    console.log("Live content found:", content);

    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};