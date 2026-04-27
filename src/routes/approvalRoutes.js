import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";
import {
  getPendingContents,
  approveContent,
  rejectContent,
} from "../controllers/approvalController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Approval
 *   description: Principal Approval APIs
 */

/**
 * @swagger
 * /approval/pending:
 *   get:
 *     summary: Get all pending contents
 *     description: Returns a list of all content items that are pending approval. Accessible only by principals.
 *     tags: [Approval]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of pending contents fetched successfully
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
 *                     enum: [pending]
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
 *         description: Forbidden - Only principals can access this route
 *       500:
 *         description: Internal server error
 */
router.get(
  "/pending",
  authMiddleware,
  roleMiddleware("principal"),
  getPendingContents,
);

/**
 * @swagger
 * /approval/approve/{id}:
 *   put:
 *     summary: Approve content by ID
 *     description: Allows a principal to approve pending content. Once approved, the content is added to the content rotation schedule.
 *     tags: [Approval]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Content ID to approve
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Content approved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Approved successfully
 *       401:
 *         description: Unauthorized - Token missing or invalid
 *       403:
 *         description: Forbidden - Only principals can access this route
 *       404:
 *         description: Content not found
 *       500:
 *         description: Internal server error
 */
router.put(
  "/approve/:id",
  authMiddleware,
  roleMiddleware("principal"),
  approveContent,
);
/**
 * @swagger
 * /approval/reject/{id}:
 *   put:
 *     summary: Reject content by ID
 *     description: Allows a principal to reject pending content and provide a rejection reason.
 *     tags: [Approval]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Content ID to reject
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - reason
 *             properties:
 *               reason:
 *                 type: string
 *                 example: Image quality is poor
 *     responses:
 *       200:
 *         description: Content rejected successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Rejected successfully
 *       401:
 *         description: Unauthorized - Token missing or invalid
 *       403:
 *         description: Forbidden - Only principals can access this route
 *       404:
 *         description: Content not found
 *       500:
 *         description: Internal server error
 */

router.put(
  "/reject/:id",
  authMiddleware,
  roleMiddleware("principal"),
  rejectContent,
);

export default router;
