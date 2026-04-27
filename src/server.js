import dotenv from "dotenv";
import app from "./app.js";
import sequelize from "./configs/db.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

sequelize.sync().then(() => {
  console.log("DB Connected");

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});