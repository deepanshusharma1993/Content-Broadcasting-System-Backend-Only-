import { DataTypes } from "sequelize";
import sequelize from "../configs/db.js";

const ContentSchedule = sequelize.define("ContentSchedule", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  content_id: DataTypes.INTEGER,
  subject: DataTypes.STRING,
  rotation_order: DataTypes.INTEGER,
  duration: DataTypes.INTEGER
});

export default ContentSchedule;