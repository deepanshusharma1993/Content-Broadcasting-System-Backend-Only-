import express from "express";
import { getLiveContent } from "../controllers/publicController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Public
 *   description: Public APIs
 */
/**
 * @swagger
 * /public/content/live/{teacherId}:
 *   get:
 *     summary: Get live content
 *     tags: [Public]
 *     parameters:
 *       - in: path
 *         name: teacherId
 *         required: true
 *         schema:
 *           type: integer
 *       - in: query
 *         name: subject
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Live content fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       500:
 *         description: Server error
 */
router.get("/content/live/:teacherId", getLiveContent);



export default router;