import Content from "../models/Content.js";
import ContentSchedule from "../models/ContentSchedule.js";

export const getLiveContent = async (teacherId, subject) => {
  const now = new Date();

  const contents = await Content.findAll({
    where: {
      uploaded_by: teacherId,
      status: "approved",
      subject
    }
  });

 
  const activeContents = contents.filter(
    (c) =>
      c.start_time &&
      c.end_time &&
      now >= c.start_time &&
      now <= c.end_time
  );

  if (!activeContents.length) return null;

  const schedules = await ContentSchedule.findAll({
    where: { subject },
    order: [["rotation_order", "ASC"]]
  });

  const totalDuration = schedules.reduce((sum, s) => sum + s.duration, 0);

  const currentMinutes = Math.floor(Date.now() / 60000);
  const position = currentMinutes % totalDuration;

  let accumulated = 0;

  for (const s of schedules) {
    accumulated += s.duration;
    if (position < accumulated) {
      return activeContents.find((c) => c.id === s.content_id);
    }
  }

  return null;
};