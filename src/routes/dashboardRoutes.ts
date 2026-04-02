import { Router } from "express";
import { getSummary } from "../controllers/dashboardController";
import { asyncHandler } from "../middleware/asyncHandler";
import { authenticateUser } from "../middleware/authenticateUser";
import { requireRole } from "../middleware/requireRole";

const router = Router();

/**
 * @swagger
 * /api/dashboard/summary:
 *   get:
 *     summary: Get dashboard summary metrics
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: recentLimit
 *         schema:
 *           type: integer
 *           example: 5
 *     responses:
 *       200:
 *         description: Dashboard totals and recent records
 */
router.get(
  "/summary",
  authenticateUser,
  requireRole(["ADMIN", "ANALYST", "VIEWER"]),
  asyncHandler(getSummary)
);

export default router;
