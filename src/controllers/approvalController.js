import Content from "../models/Content.js";
import ContentSchedule from "../models/ContentSchedule.js";

export const getPendingContents = async (req, res) => {
  try {
    const contents = await Content.findAll({
      where: { status: "pending" }
    });

    res.json(contents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const approveContent = async (req, res) => {
  try {
    const content = await Content.findByPk(req.params.id);

    if (!content) return res.status(404).json({ message: "Not found" });

    await content.update({ status: "approved" });

    const lastOrder = await ContentSchedule.max("rotation_order", {
      where: { subject: content.subject }
    });

    await ContentSchedule.create({
      content_id: content.id,
      subject: content.subject,
      rotation_order: (lastOrder || 0) + 1,
      duration: 5
    });

    res.json({ message: "Approved successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const rejectContent = async (req, res) => {
  try {
    const { reason } = req.body;

    const content = await Content.findByPk(req.params.id);

    if (!content) return res.status(404).json({ message: "Not found" });

    await content.update({
      status: "rejected",
      rejection_reason: reason
    });

    res.json({ message: "Rejected successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};