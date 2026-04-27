import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";
import {
  uploadContent,
  getMyContents,
  updateContent,
  deleteContent,
} from "../controllers/contentController.js";

const router = express.Router();
/**
 * @swagger
 * tags:
 *   name: Content
 *   description: Teacher Content APIs
 */

/**
 * @swagger
 * /content/upload:
 *   post:
 *     summary: Upload content
 *     tags: [Content]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               subject:
 *                 type: string
 *               start_time:
 *                 type: string
 *               end_time:
 *                 type: string
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Content uploaded
 */

router.post("/upload", authMiddleware, roleMiddleware("teacher"), 
upload.single("file"), uploadContent );
/**
 * @swagger
 * /content/my:
 *   get:
 *     summary: Get all uploaded contents of the logged-in teacher
 *     description: Returns a list of all content uploaded by the authenticated teacher.
 *     tags: [Content]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of uploaded contents fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   title:
 *                     type: string
 *                     example: Science Poster
 *                   description:
 *                     type: string
 *                     example: Human Digestive System
 *                   subject:
 *                     type: string
 *                     example: Science
 *                   file_path:
 *                     type: string
 *                     example: uploads/1745581111111-science.png
 *                   file_type:
 *                     type: string
 *                     example: image/png
 *                   file_size:
 *                     type: integer
 *                     example: 102400
 *                   status:
 *                     type: string
 *                     enum: [uploaded, pending, approved, rejected]
 *                     example: pending
 *                   rejection_reason:
 *                     type: string
 *                     nullable: true
 *                     example: null
 *                   start_time:
 *                     type: string
 *                     format: date-time
 *                     example: 2026-04-25T12:00:00.000Z
 *                   end_time:
 *                     type: string
 *                     format: date-time
 *                     example: 2026-04-30T12:00:00.000Z
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                   updatedAt:
 *                     type: string
 *                     format: date-time
 *       401:
 *         description: Unauthorized - Token missing or invalid
 *       403:
 *         description: Forbidden - Only teachers can access this route
 *       500:
 *         description: Internal server error
 */
router.get("/my", authMiddleware, roleMiddleware("teacher"), getMyContents);


/**
 * @swagger
 * /content/{id}:
 *   put:
 *     summary: Update content by ID
 *     description: Allows a teacher to update their uploaded content details.
 *     tags: [Content]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Content ID
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Updated Science Poster
 *               description:
 *                 type: string
 *                 example: Updated Human Digestive System content
 *               subject:
 *                 type: string
 *                 example: Science
 *               start_time:
 *                 type: string
 *                 format: date-time
 *                 example: 2026-04-25T12:00:00.000Z
 *               end_time:
 *                 type: string
 *                 format: date-time
 *                 example: 2026-04-30T12:00:00.000Z
 *     responses:
 *       200:
 *         description: Content updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 title:
 *                   type: string
 *                 description:
 *                   type: string
 *                 subject:
 *                   type: string
 *                 file_path:
 *                   type: string
 *                 file_type:
 *                   type: string
 *                 file_size:
 *                   type: integer
 *                 status:
 *                   type: string
 *                 start_time:
 *                   type: string
 *                   format: date-time
 *                 end_time:
 *                   type: string
 *                   format: date-time
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Content not found
 *       500:
 *         description: Internal server error
 */
router.put("/:id", authMiddleware, roleMiddleware("teacher"), updateContent);


/**
 * @swagger
 * /content/{id}:
 *   delete:
 *     summary: Delete content by ID
 *     description: Allows a teacher to delete their uploaded content.
 *     tags: [Content]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Content ID
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Content deleted successfully
 *       404:
 *         description: Content not found
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */

router.delete("/:id", authMiddleware, roleMiddleware("teacher"), deleteContent);

export default router;
