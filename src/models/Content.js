import { DataTypes } from "sequelize";
import sequelize from "../configs/db.js";

const Content = sequelize.define("Content", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: DataTypes.STRING,
  description: DataTypes.TEXT,
  subject: DataTypes.STRING,
  file_path: DataTypes.STRING,
  file_type: DataTypes.STRING,
  file_size: DataTypes.INTEGER,
  uploaded_by: DataTypes.INTEGER,
  
  status: {
    type: DataTypes.ENUM("uploaded", "pending", "approved", "rejected"),
    defaultValue: "pending"
  },
  rejection_reason: DataTypes.TEXT,
  start_time: DataTypes.DATE,
  end_time: DataTypes.DATE
});

export default Content;