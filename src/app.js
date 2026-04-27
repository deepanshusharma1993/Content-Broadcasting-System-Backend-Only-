import express from "express";
import authRoutes from "./routes/authRoutes.js";
import { swaggerUi, specs } from "./configs/swagger.js";
import contentRoutes from "./routes/contentRoutes.js";
import approvalRoutes from "./routes/approvalRoutes.js";
import publicRoutes from "./routes/publicRoutes.js";


const app = express();
app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

app.use("/api/auth", authRoutes);
app.use("/api/content", contentRoutes);
app.use("/api/approval", approvalRoutes);
app.use("/api/public", publicRoutes);
app.use("/api/auth", authRoutes);

app.use(express.json());

export default app;