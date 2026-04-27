import express from "express";
import rateLimit from "express-rate-limit";

import authRoutes from "./routes/authRoutes.js";
import { swaggerUi, specs } from "./configs/swagger.js";
import contentRoutes from "./routes/contentRoutes.js";
import approvalRoutes from "./routes/approvalRoutes.js";
import publicRoutes from "./routes/publicRoutes.js";

const app = express();
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100, 
  message: {
    status: 429,
    message: "Too many requests, please try again later",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(limiter); 
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

app.use("/api/auth", authRoutes);
app.use("/api/content", contentRoutes);
app.use("/api/approval", approvalRoutes);
app.use("/api/public", publicRoutes);

export default app;